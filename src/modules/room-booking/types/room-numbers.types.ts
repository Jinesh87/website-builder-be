/** Room numbers: the hotel's rooms by number, which booking has which room, and the room-by-room chart. */

export type RoomNumberView = { id: string; number: string };

/** Sent when saving a room type: existing rooms keep their id (so a rename keeps its bookings), new ones have none. */
export type RoomNumberInput = { id?: string; number: string };

/** A room given to a booking. roomId is null when the room was removed later (the number is kept). */
export type AssignedRoom = { roomId: string | null; roomTypeId: string; number: string };

/** Rooms staff can give a booking: each booked type with its rooms, free or not for the stay. */
export type RoomChoices = {
  types: {
    roomTypeId: string;
    roomName: string;
    /** Rooms of this type the booking has. */
    needed: number;
    rooms: { id: string; number: string; free: boolean; current: boolean }[];
  }[];
};

/** One row per room, one column per night. */
export type RoomChart = {
  from: string;
  days: string[];
  types: { id: string; name: string; active: boolean; rooms: RoomNumberView[] }[];
  /** Bookings on a room: checkIn ≤ night < checkOut. */
  stays: { roomId: string; bookingId: string; reference: string; guestName: string; status: string; checkIn: string; checkOut: string }[];
  /** Rooms blocked by number; `to` is the last blocked night. */
  blocks: { roomId: string; blockId: string; from: string; to: string; reason: string | null }[];
  /** Bookings in these nights still missing room numbers. */
  unassigned: { bookingId: string; reference: string; guestName: string; checkIn: string; checkOut: string; missing: number }[];
};
