/**
 * Booking receipts as PDF: for staff from the dashboard, for guests by the secret link in their emails and on the
 * confirmation page, and attached to the guest's emails. Always built from the booking as it is now.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { invoiceSeller } from "../../shop/services/shop-invoice-seller.js";
import { htmlToPdf } from "../../shop/utils/html-to-pdf.js";
import type { RoomBookingView } from "../types/room-booking.types.js";
import { receiptFilename, renderReceiptHtml, type ReceiptHotel } from "../utils/room-receipt-html.js";
import { roomSettingsService } from "./room-settings.service.js";
import { BOOKING_INCLUDE, bookingView, hasReceipt } from "./room-views.js";

export type ReceiptFile = { content: Buffer; filename: string };

async function hotelOf(websiteId: string, fallbackName: string): Promise<ReceiptHotel> {
  const seller = (await invoiceSeller(websiteId))?.seller;
  return {
    name: seller?.companyName || fallbackName,
    address: seller?.companyAddress ?? null,
    phone: seller?.companyPhone ?? null,
    email: seller?.companyEmail ?? null,
    gstin: seller?.companyGstin ?? null,
    logoUrl: seller?.logoUrl ?? null,
  };
}

async function render(websiteId: string, booking: RoomBookingView): Promise<ReceiptFile> {
  if (!hasReceipt(booking.status)) throw new AppError(400, "This booking isn't paid or confirmed, so it has no receipt yet.", "ROOM_RECEIPT_NOT_READY");
  const [hotel, settings] = await Promise.all([hotelOf(websiteId, "Hotel"), roomSettingsService.get(websiteId)]);
  const html = renderReceiptHtml(hotel, booking, settings);
  return { content: await htmlToPdf(html), filename: receiptFilename(booking.reference) };
}

export const roomReceiptService = {
  /** Staff download. Callers check the website and the module first. */
  async forStaff(websiteId: string, bookingId: string): Promise<ReceiptFile> {
    const row = await prisma.roomBooking.findFirst({ where: { id: bookingId, websiteId }, include: BOOKING_INCLUDE });
    if (!row) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
    return render(websiteId, bookingView(row));
  },

  /** Guest download by the link in their email or on the confirmation page. */
  async forGuest(websiteId: string, token: string): Promise<ReceiptFile> {
    const row = await prisma.roomBooking.findFirst({ where: { websiteId, payToken: token }, include: BOOKING_INCLUDE });
    if (!row || !hasReceipt(row.status)) throw new AppError(404, "This receipt link isn't valid. Please contact the hotel.", "ROOM_RECEIPT_INVALID");
    return render(websiteId, bookingView(row));
  },

  /** For an email attachment: null when the PDF can't be made, so the email still goes. */
  async attachment(websiteId: string, booking: RoomBookingView): Promise<ReceiptFile | null> {
    if (!hasReceipt(booking.status)) return null;
    try {
      return await render(websiteId, booking);
    } catch (error) {
      logger.warn({ err: error, websiteId, bookingId: booking.id }, "Room receipt PDF not made for email");
      return null;
    }
  },
};
