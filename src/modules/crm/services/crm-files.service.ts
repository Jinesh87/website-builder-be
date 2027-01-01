/**
 * Files on a lead: what the visitor sent with the form, plus what staff add from the CRM (site photos, drawings,
 * price lists). Staff remove their own files; managers and the owner remove any. Both show in the lead's history.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { removeStoredFiles } from "../../support/services/support-attachments.js";
import type { UploadedFile } from "../../support/types/support.types.js";
import { MAX_ENQUIRY_FILE_MB, storeEnquiryFiles } from "../../website-enquiries/enquiry-attachments.js";
import type { CrmActor } from "../types/crm.types.js";
import { canManage, findLead } from "./crm-access.js";

export const MAX_LEAD_FILE_MB = MAX_ENQUIRY_FILE_MB;
/** Per lead, visitor files included. */
export const MAX_LEAD_FILES = 30;
/** At most this many in one upload. */
export const MAX_LEAD_FILES_AT_ONCE = 10;

const names = (list: string[]) => (list.length <= 3 ? list.join(", ") : `${list.slice(0, 3).join(", ")} and ${list.length - 3} more`);

export const crmFilesService = {
  async add(actor: CrmActor, leadId: string, files: UploadedFile[], label: string | undefined): Promise<number> {
    const lead = await findLead(actor, leadId);
    if (files.length === 0) throw new AppError(400, "Choose a file to add.", "NO_FILES");
    const tag = label?.trim().slice(0, 120) || "Added by staff";
    const count = await storeEnquiryFiles(lead.websiteId, lead.id, files, files.map(() => tag), MAX_LEAD_FILES, actor.userId);
    await prisma.websiteEnquiryActivity.create({
      data: {
        enquiryId: lead.id,
        kind: "FILE_ADDED",
        actorId: actor.userId,
        body: names(files.map((file) => file.originalname.slice(-120))),
        meta: { count },
      },
    });
    return count;
  },

  async remove(actor: CrmActor, leadId: string, fileId: string): Promise<void> {
    const lead = await findLead(actor, leadId);
    const file = await prisma.websiteEnquiryAttachment.findFirst({ where: { id: fileId, enquiryId: lead.id } });
    if (!file) throw new AppError(404, "File not found.", "FILE_NOT_FOUND");
    if (!canManage(actor) && file.uploadedById !== actor.userId) {
      throw new AppError(403, "You can remove only files you added. Ask a manager to remove this one.", "CRM_FILE_NOT_YOURS");
    }
    await prisma.websiteEnquiryAttachment.delete({ where: { id: file.id } });
    await removeStoredFiles([file.storageKey]);
    await prisma.websiteEnquiryActivity.create({
      data: { enquiryId: lead.id, kind: "FILE_REMOVED", actorId: actor.userId, body: file.fileName },
    });
  },
};
