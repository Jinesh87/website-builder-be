/**
 * Steps every booking write shares (website guests, desk bookings, edits): checking that the wanted rooms are free
 * under the room-type locks, and creating the booking row with a fresh reference.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { freeRooms } from "../utils/room-pricing.js";
import { newBookingReference } from "../utils/room-reference.js";
import { lockRoomTypes, takenRooms } from "./room-availability.js";

type Tx = Prisma.TransactionClient;
const REFERENCE_ATTEMPTS = 5;

/**
 * Locks the room types and throws ROOMS_NOT_FREE (409) unless every wanted type has that many rooms free on every
 * night. exceptBookingId leaves one booking out (the one being edited).
 */
export async function assertRoomsFree(
  tx: Tx,
  websiteId: string,
  wanted: Map<string, number>,
  types: { id: string; name: string; roomCount: number }[],
  checkIn: Date,
  checkOut: Date,
  now: Date,
  extraLockIds: string[] = [],
  exceptBookingId?: string,
): Promise<void> {
  await lockRoomTypes(tx, [...wanted.keys(), ...extraLockIds]);
  const taken = await takenRooms(tx, websiteId, [...wanted.keys()], checkIn, checkOut, now, exceptBookingId);
  for (const [typeId, rooms] of wanted) {
    const type = types.find((item) => item.id === typeId)!;
    const free = freeRooms(type.roomCount, taken.get(typeId) ?? [], checkIn, checkOut);
    if (free < rooms) {
      throw new AppError(
        409,
        free === 0 ? `${type.name} is fully booked for these dates.` : `Only ${free} ${type.name} room${free === 1 ? " is" : "s are"} free for these dates.`,
        "ROOMS_NOT_FREE",
      );
    }
  }
}

/** Creates the booking, retrying the rare clash of two random references. */
export async function createBookingRow(
  tx: Tx,
  data: Omit<Prisma.RoomBookingUncheckedCreateInput, "reference">,
): Promise<Prisma.RoomBookingGetPayload<object>> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await tx.roomBooking.create({ data: { ...data, reference: newBookingReference() } });
    } catch (error) {
      const clash = error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
      if (!clash || attempt >= REFERENCE_ATTEMPTS) throw error;
    }
  }
}
