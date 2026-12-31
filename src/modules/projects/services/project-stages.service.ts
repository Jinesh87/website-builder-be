import { randomUUID } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { dayDate } from "../../accounts/utils/payment-methods.js";
import type { DiskUpload } from "../../media/types/media.types.js";
import { mediaService, mediaUrl } from "../../media/services/media.service.js";
import type { ProjectDetail, StageAttachment, StageChangeInput, StageTask } from "../types/project-run.types.js";
import { advanceProject } from "./project-advance.js";
import { openProjects } from "./projects-access.js";
import { projectsService } from "./projects.service.js";

type Ref = { websiteId: string; projectId: string; stageId: string };
const conflict = (message: string, code: string) => new AppError(409, message, code);
const json = (value: unknown) => value as Prisma.InputJsonValue;

/** The stage, when its project is in this website and still running. */
async function openStage(ref: Ref, actor: AuthUser, { needsActive = true } = {}) {
  const website = await openProjects(ref.websiteId, actor);
  const stage = await prisma.projectStage.findFirst({
    where: { id: ref.stageId, project: { id: ref.projectId, websiteId: ref.websiteId } },
    include: { project: { select: { status: true } } },
  });
  if (!stage) throw new AppError(404, "Stage not found.", "STAGE_NOT_FOUND");
  if (needsActive && stage.project.status !== "ACTIVE") {
    throw conflict(stage.project.status === "ON_HOLD" ? "Resume the project first." : "This project is closed.", "PROJECT_NOT_ACTIVE");
  }
  return { stage, clientId: website.clientId, tasks: stage.tasks as StageTask[], attachments: stage.attachments as StageAttachment[] };
}

const done = (ref: Ref) => projectsService.detail(ref.websiteId, ref.projectId);

/** Work on one stage of a project. Changes stay in the project; the workflow is not touched. */
export class ProjectStagesService {
  async addTask(ref: Ref, text: string, actor: AuthUser): Promise<ProjectDetail> {
    const { stage, tasks } = await openStage(ref, actor);
    if (stage.status === "DONE") throw conflict("This stage is done.", "STAGE_DONE");
    if (tasks.length >= 40) throw conflict("A stage can have up to 40 tasks.", "TOO_MANY_TASKS");
    await prisma.projectStage.update({ where: { id: stage.id }, data: { tasks: json([...tasks, { id: randomUUID(), text: text.trim(), done: false }]) } });
    return done(ref);
  }

  async setTask(ref: Ref, taskId: string, change: { done?: boolean; remove?: boolean }, actor: AuthUser): Promise<ProjectDetail> {
    const { stage, tasks } = await openStage(ref, actor);
    if (stage.status === "DONE") throw conflict("This stage is done.", "STAGE_DONE");
    if (!tasks.some((task) => task.id === taskId)) throw new AppError(404, "Task not found.", "TASK_NOT_FOUND");
    const next = change.remove ? tasks.filter((task) => task.id !== taskId) : tasks.map((task) => (task.id === taskId ? { ...task, done: Boolean(change.done) } : task));
    await prisma.projectStage.update({ where: { id: stage.id }, data: { tasks: json(next) } });
    return done(ref);
  }

  /** Saves a new file in the client's library and adds it to the stage. Checked first, so a refused file isn't kept. */
  async upload(ref: Ref, file: DiskUpload, actor: AuthUser): Promise<ProjectDetail> {
    const { stage, attachments } = await openStage(ref, actor);
    if (stage.files === "off") throw conflict("Files are turned off for this stage.", "FILES_OFF");
    if (attachments.length >= 30) throw conflict("A stage can have up to 30 files.", "TOO_MANY_FILES");
    const saved = await mediaService.uploadFromDisk(file, { websiteId: ref.websiteId }, actor, { office: true });
    return this.attach(ref, saved.id, actor);
  }

  /** Adds a file from the media library (uploaded there first). */
  async attach(ref: Ref, mediaId: string, actor: AuthUser): Promise<ProjectDetail> {
    const { stage, clientId, attachments } = await openStage(ref, actor);
    if (stage.files === "off") throw conflict("Files are turned off for this stage.", "FILES_OFF");
    if (attachments.length >= 30) throw conflict("A stage can have up to 30 files.", "TOO_MANY_FILES");
    const file = await prisma.mediaFile.findFirst({ where: { id: mediaId, clientId }, select: { id: true, fileName: true } });
    if (!file) throw new AppError(404, "File not found.", "MEDIA_NOT_FOUND");
    if (attachments.some((item) => item.mediaId === file.id)) return done(ref);
    const added: StageAttachment = { mediaId: file.id, name: file.fileName, url: mediaUrl(file.id), addedAt: new Date().toISOString() };
    await prisma.projectStage.update({ where: { id: stage.id }, data: { attachments: json([...attachments, added]) } });
    return done(ref);
  }

  async detach(ref: Ref, mediaId: string, actor: AuthUser): Promise<ProjectDetail> {
    const { stage, attachments } = await openStage(ref, actor);
    await prisma.projectStage.update({ where: { id: stage.id }, data: { attachments: json(attachments.filter((item) => item.mediaId !== mediaId)) } });
    return done(ref);
  }

  /** Work is finished: done, or waiting for approval when the stage needs one. */
  async complete(ref: Ref, actor: AuthUser): Promise<ProjectDetail> {
    const { stage, tasks, attachments } = await openStage(ref, actor);
    if (stage.status !== "IN_PROGRESS") throw conflict("Only a stage in progress can be marked done.", "STAGE_NOT_IN_PROGRESS");
    const left = tasks.filter((task) => !task.done).length;
    if (left) throw conflict(`Tick the ${left} open ${left === 1 ? "task" : "tasks"} first, or remove ${left === 1 ? "it" : "them"}.`, "TASKS_OPEN");
    if (stage.files === "required" && !attachments.length) throw conflict("This stage needs files. Add them first.", "FILES_NEEDED");
    return this.finish(ref, stage.id, stage.approval === "none" ? { status: "DONE", doneAt: new Date() } : { status: "AWAITING_APPROVAL" });
  }

  async approve(ref: Ref, actor: AuthUser): Promise<ProjectDetail> {
    const { stage } = await openStage(ref, actor);
    if (stage.status !== "AWAITING_APPROVAL") throw conflict("This stage isn't waiting for approval.", "STAGE_NOT_AWAITING");
    const me = (await prisma.user.findUnique({ where: { id: actor.id }, select: { fullName: true } }))?.fullName ?? "your team";
    const approvedBy = stage.approval === "customer" ? `Customer (recorded by ${me})` : me;
    return this.finish(ref, stage.id, { status: "DONE", doneAt: new Date(), approvedBy });
  }

  /** Not approved: back to work, with the reason in the note. */
  async sendBack(ref: Ref, note: string | null, actor: AuthUser): Promise<ProjectDetail> {
    const { stage } = await openStage(ref, actor);
    if (stage.status !== "AWAITING_APPROVAL") throw conflict("This stage isn't waiting for approval.", "STAGE_NOT_AWAITING");
    await prisma.projectStage.update({ where: { id: stage.id }, data: { status: "IN_PROGRESS", note: note?.trim() || stage.note } });
    return done(ref);
  }

  /** Project-only changes: who does it, days, due day, note. */
  async change(ref: Ref, input: StageChangeInput, actor: AuthUser): Promise<ProjectDetail> {
    const { stage, clientId } = await openStage(ref, actor, { needsActive: false });
    if (input.ownerUserId) {
      const person = await prisma.user.findFirst({ where: { id: input.ownerUserId, clientId }, select: { id: true } });
      if (!person) throw new AppError(400, "That person isn't in your team.", "STAGE_OWNER_UNKNOWN");
    }
    const data: Prisma.ProjectStageUncheckedUpdateInput = {};
    if (input.ownerUserId !== undefined) data.ownerUserId = input.ownerUserId;
    if (input.ownerTeam !== undefined) data.ownerTeam = input.ownerTeam?.trim() || null;
    if (input.days !== undefined) data.days = input.days;
    if (input.dueOn !== undefined) data.dueOn = input.dueOn ? dayDate(input.dueOn) : null;
    if (input.note !== undefined) data.note = input.note?.trim() || null;
    if (input.progressPercent !== undefined) data.progressPercent = input.progressPercent;
    await prisma.projectStage.update({ where: { id: stage.id }, data });
    return done(ref);
  }

  private async finish(ref: Ref, stageId: string, data: Prisma.ProjectStageUpdateInput): Promise<ProjectDetail> {
    await prisma.$transaction(async (tx) => {
      await tx.projectStage.update({ where: { id: stageId }, data });
      await advanceProject(tx, ref.projectId);
    });
    return done(ref);
  }
}

export const projectStagesService = new ProjectStagesService();
