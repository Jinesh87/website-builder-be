/**
 * POST <site>/enquiry-status — "Track application" on a website (site-export imported-forms-runtime.js). The visitor
 * gives the reference from the form's reply (ENQ-12) and the phone number they sent with it; both must match. Only
 * the stage is returned: no notes, documents or other answers.
 */
import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../config/prisma.js";
import { trackedStage } from "../school/school-records.js";
import { liveSiteEngineService } from "../websites/services/live-site-engine.service.js";

const NOT_FOUND = "We couldn't find that reference with this mobile number. Check both and try again.";

/** What the owner's enquiry status means to the person who sent it. 1 = received, 2 = being reviewed, 3 = done. */
const STAGES: Record<string, number> = { NEW: 1, IN_PROGRESS: 2, RESOLVED: 3 };

export function isEnquiryStatus(req: Request): boolean {
  return req.method === "POST" && (req.path === "/enquiry-status" || req.path === "/api/enquiry-status");
}

/** The number in "ENQ-12", "enq 12" or "12"; null when it isn't a reference. */
export function referenceNumber(value: unknown): number | null {
  const match = typeof value === "string" ? /^\s*(?:ENQ)?[\s-]*(\d{1,9})\s*$/i.exec(value) : null;
  const number = match ? Number(match[1]) : 0;
  return number > 0 ? number : null;
}

/** Same phone number, however it was typed (+91, spaces, leading 0): the last 10 digits match. */
export function samePhone(a: unknown, b: unknown): boolean {
  const digits = (value: unknown) => (typeof value === "string" ? value.replace(/\D/g, "") : "");
  const [first, second] = [digits(a), digits(b)];
  if (first.length < 7 || second.length < 7) return false;
  return first.length >= 10 && second.length >= 10 ? first.slice(-10) === second.slice(-10) : first === second;
}

export async function handleEnquiryStatus(identifier: string, req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const website = identifier ? await liveSiteEngineService.resolveWebsite(identifier) : null;
    if (!website) {
      res.status(404).json({ error: "Website not found or not published" });
      return;
    }
    const body: Record<string, unknown> = req.body && typeof req.body === "object" ? req.body : {};
    const enquiryNumber = referenceNumber(body.reference);
    const enquiry = enquiryNumber
      ? await prisma.websiteEnquiry.findFirst({
          where: { websiteId: website.id, enquiryNumber },
          select: { id: true, enquiryNumber: true, name: true, phone: true, status: true, createdAt: true },
        })
      : null;
    const stage = enquiry ? STAGES[enquiry.status] : undefined;
    // One answer for a wrong reference and a wrong number, so references can't be tested one by one.
    if (!enquiry || !stage || !samePhone(enquiry.phone, body.phone)) {
      res.status(404).json({ error: NOT_FOUND });
      return;
    }
    // School template sites have their own admission steps.
    const school = await prisma.website.findUnique({ where: { id: website.id }, select: { schoolContent: true } });
    const tracked = school?.schoolContent ? await trackedStage(website.id, enquiry.id) : null;
    res.setHeader("Cache-Control", "no-store");
    res.json({ reference: `ENQ-${enquiry.enquiryNumber}`, name: enquiry.name, stage, sentAt: enquiry.createdAt, ...tracked });
  } catch (error) {
    next(error);
  }
}
