/**
 * Keeps monthly and yearly bookings in step with their shop order: made when the order is paid or confirmed (COD), and
 * stopped when it is cancelled, failed or returned. Runs on every order status change; never throws.
 */
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { ShopOrderStatus } from "../../generated/prisma/client.js";
import { orderBuyer } from "../shop/utils/shop-order-buyer.js";
import { monthlyDates, starIndex, yearlyDates } from "./nakshatra.js";
import { repeatBookings } from "./pooja-note.js";

const LIVE: ShopOrderStatus[] = [ShopOrderStatus.PAID, ShopOrderStatus.PROCESSING, ShopOrderStatus.SHIPPED, ShopOrderStatus.DELIVERED];
const STOPPED: ShopOrderStatus[] = [ShopOrderStatus.CANCELLED, ShopOrderStatus.FAILED, ShopOrderStatus.RETURNED];

const todayIso = () => new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);

export async function syncPoojaSubscriptions(orderId: string): Promise<void> {
  try {
    const order = await prisma.shopOrder.findUnique({
      where: { id: orderId },
      select: {
        id: true, websiteId: true, number: true, status: true, posCustomer: true,
        customer: { select: { id: true, fullName: true, email: true, phone: true, isGuest: true } },
        items: { select: { id: true, note: true, productName: true, variantName: true, unitPricePaise: true, product: { select: { repeatBooking: true } } } },
      },
    });
    if (!order) return;
    if (STOPPED.includes(order.status)) {
      await prisma.poojaSubscription.updateMany({ where: { orderId, status: "ACTIVE" }, data: { status: "CANCELLED" } });
      return;
    }
    if (!LIVE.includes(order.status)) return;
    const buyer = orderBuyer(order);
    for (const item of order.items) {
      // Only products the temple ticked "Allow monthly / yearly booking" on.
      if (!item.product?.repeatBooking) continue;
      for (const booking of repeatBookings(item.note)) {
        const exists = await prisma.poojaSubscription.findUnique({
          where: { orderItemId_segment: { orderItemId: item.id, segment: booking.segment } },
          select: { id: true },
        });
        if (exists) continue;
        const amountPaise = item.unitPricePaise * booking.perTime;
        // Poojas carry the star as their choice; donations as a typed "Birth star".
        const star = starIndex(item.variantName) >= 0 ? item.variantName : (booking.star ?? item.variantName);
        const plan = booking.every === "YEAR" ? yearlyDates : monthlyDates;
        const dates = plan(star, booking.firstIso ?? todayIso(), booking.times);
        await prisma.poojaSubscription.create({
          data: {
            websiteId: order.websiteId,
            orderId: order.id,
            orderNumber: order.number,
            orderItemId: item.id,
            segment: booking.segment,
            productName: item.productName,
            star: star.slice(0, 160),
            details: booking.details.slice(0, 500),
            buyerName: buyer.fullName.slice(0, 160),
            buyerEmail: buyer.email,
            buyerPhone: buyer.phone,
            every: booking.every,
            months: booking.times,
            perMonth: booking.perTime,
            unitPricePaise: item.unitPricePaise,
            payMonthly: booking.payEach,
            dates: {
              create: dates.map((iso, monthIndex) => {
                const paid = monthIndex === 0 || !booking.payEach;
                return {
                  monthIndex,
                  poojaOn: new Date(`${iso}T00:00:00Z`),
                  amountPaise,
                  paid,
                  paidVia: paid ? "ORDER" : null,
                  paidAt: paid ? new Date() : null,
                };
              }),
            },
          },
        });
        logger.info({ websiteId: order.websiteId, orderId, every: booking.every, times: booking.times }, "Repeating booking made");
      }
    }
  } catch (error) {
    logger.warn({ err: error, orderId }, "Monthly pooja sync skipped");
  }
}
