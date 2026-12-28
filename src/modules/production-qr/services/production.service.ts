import { randomBytes, randomUUID } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import { deleteObject, putObject } from "../../../common/storage/object-storage.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, type ProductionRelease } from "../../../generated/prisma/client.js";
import type { JobInput, ProductionJobView, ProductionReleaseView, ReleaseFile, ReleaseInput, UploadInput } from "../types/production.types.js";
import { readReleaseZip } from "../utils/release-zip.js";

/** Where a release's files are stored. */
export const releaseFileKey = (releaseId: string, path: string) => `production/${releaseId}/${path}`;

/** The link path on the website's own address. */
export const releasePath = (release: Pick<ProductionRelease, "token" | "folder">) => `/production/${release.token}/${release.folder}/index.html`;

const MAX_JOBS = 500;
const clean = (value: string | null | undefined) => value?.trim() || null;

function releaseView(release: ProductionRelease, names: Map<string, string>): ProductionReleaseView {
  return {
    id: release.id,
    revision: release.revision,
    note: release.note,
    folder: release.folder,
    panelCount: release.panelCount,
    sizeBytes: release.sizeBytes,
    live: release.live,
    page: release.page === "viewer" ? "viewer" : "installer",
    path: releasePath(release),
    uploadedBy: release.uploadedById ? (names.get(release.uploadedById) ?? null) : null,
    createdAt: release.createdAt.toISOString(),
  };
}

/** Production QR: SketchUp releases a website owner hosts for their installers. Callers check access first. */
class ProductionService {
  async list(websiteId: string): Promise<ProductionJobView[]> {
    const jobs = await prisma.productionJob.findMany({
      where: { websiteId },
      orderBy: { updatedAt: "desc" },
      take: MAX_JOBS,
      include: { releases: { orderBy: { createdAt: "desc" } } },
    });
    const ids = [...new Set(jobs.flatMap((job) => job.releases.flatMap((release) => (release.uploadedById ? [release.uploadedById] : []))))];
    const users = ids.length ? await prisma.user.findMany({ where: { id: { in: ids } }, select: { id: true, fullName: true } }) : [];
    const names = new Map(users.map((user) => [user.id, user.fullName]));
    return jobs.map((job) => ({
      id: job.id,
      project: job.project,
      label: job.label,
      releases: job.releases.map((release) => releaseView(release, names)),
      updatedAt: job.updatedAt.toISOString(),
    }));
  }

  async upload(websiteId: string, clientId: string, zipBytes: Buffer, input: UploadInput, actorId: string): Promise<ProductionJobView[]> {
    await this.store(websiteId, clientId, zipBytes, input, actorId);
    return this.list(websiteId);
  }

  /** Stores a new revision. The same revision of a job can't be uploaded twice, so printed labels never change. */
  async store(websiteId: string, clientId: string, zipBytes: Buffer, input: UploadInput, actorId: string | null): Promise<ProductionRelease> {
    const release = readReleaseZip(zipBytes);
    const existing = await prisma.productionJob.findUnique({
      where: { websiteId_project: { websiteId, project: release.project } },
      select: { id: true, releases: { where: { revision: release.revision }, select: { id: true } } },
    });
    if (existing?.releases.length) throw alreadyThere(release.project, release.revision);
    if (!existing && (await prisma.productionJob.count({ where: { websiteId } })) >= MAX_JOBS) {
      throw new AppError(409, `You can keep up to ${MAX_JOBS} jobs. Delete old ones you no longer need.`, "PRODUCTION_FULL");
    }

    const id = randomUUID();
    const files: ReleaseFile[] = [];
    let stored: ProductionRelease;
    try {
      for (const file of release.files) {
        await putObject({ key: releaseFileKey(id, file.path), body: file.data, contentType: file.type, cacheControl: "private, no-store" });
        files.push({ path: file.path, size: file.data.length, type: file.type });
      }
      stored = await prisma.$transaction(async (tx) => {
        const label = clean(input.label);
        const job = await tx.productionJob.upsert({
          where: { websiteId_project: { websiteId, project: release.project } },
          create: { websiteId, clientId, project: release.project, label },
          update: label ? { label } : { updatedAt: new Date() },
        });
        return tx.productionRelease.create({
          data: {
            id,
            jobId: job.id,
            websiteId,
            revision: release.revision,
            note: clean(input.note),
            // 192 random bits: the link can't be guessed.
            token: randomBytes(24).toString("base64url"),
            folder: release.folder,
            panelCount: release.panelCount,
            panels: release.panels,
            page: input.page ?? "installer",
            files,
            sizeBytes: files.reduce((sum, file) => sum + file.size, 0),
            uploadedById: actorId,
          },
        });
      });
    } catch (error) {
      await removeFiles(id, files);
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") throw alreadyThere(release.project, release.revision);
      throw error;
    }
    logger.info({ websiteId, project: release.project, revision: release.revision, files: files.length }, "Production release uploaded");
    return stored;
  }

  async updateJob(websiteId: string, jobId: string, input: JobInput): Promise<ProductionJobView[]> {
    const changed = await prisma.productionJob.updateMany({ where: { id: jobId, websiteId }, data: { label: clean(input.label) } });
    if (!changed.count) throw new AppError(404, "Job not found", "PRODUCTION_JOB_NOT_FOUND");
    return this.list(websiteId);
  }

  async updateRelease(websiteId: string, releaseId: string, input: ReleaseInput): Promise<ProductionJobView[]> {
    const data: Prisma.ProductionReleaseUpdateManyMutationInput = {};
    if (input.note !== undefined) data.note = clean(input.note);
    if (input.live !== undefined) data.live = input.live;
    if (input.page !== undefined) data.page = input.page;
    const changed = await prisma.productionRelease.updateMany({ where: { id: releaseId, websiteId }, data });
    if (!changed.count) throw new AppError(404, "Release not found", "PRODUCTION_RELEASE_NOT_FOUND");
    return this.list(websiteId);
  }

  /** Deletes a release that is turned off, with its files. A job left with no releases goes too. */
  async removeRelease(websiteId: string, releaseId: string): Promise<ProductionJobView[]> {
    const release = await prisma.productionRelease.findFirst({ where: { id: releaseId, websiteId } });
    if (!release) throw new AppError(404, "Release not found", "PRODUCTION_RELEASE_NOT_FOUND");
    if (release.live) throw new AppError(409, "Turn the release off before deleting it.", "PRODUCTION_RELEASE_LIVE");
    await prisma.$transaction(async (tx) => {
      await tx.productionRelease.delete({ where: { id: release.id } });
      await tx.productionJob.deleteMany({ where: { id: release.jobId, releases: { none: {} } } });
    });
    await removeFiles(release.id, release.files as ReleaseFile[]);
    return this.list(websiteId);
  }
}

function alreadyThere(project: string, revision: string): AppError {
  return new AppError(
    409,
    `${revision} of ${project} is already uploaded, and its labels may be printed. Make the next revision in SketchUp and upload that.`,
    "PRODUCTION_RELEASE_EXISTS",
  );
}

async function removeFiles(releaseId: string, files: ReleaseFile[]): Promise<void> {
  for (const file of files) {
    await deleteObject(releaseFileKey(releaseId, file.path)).catch((error) => logger.warn({ err: error, releaseId }, "Release file not deleted"));
  }
}

export const productionService = new ProductionService();
