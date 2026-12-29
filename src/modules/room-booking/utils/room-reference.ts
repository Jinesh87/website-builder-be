import { randomInt } from "node:crypto";

/** No 0/O or 1/I/L, so a reference read over the phone isn't mistaken. */
const LETTERS = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

/** "RB-7K3Q9X": what the guest quotes to the hotel. */
export function newBookingReference(): string {
  let code = "";
  for (let i = 0; i < 6; i += 1) code += LETTERS[randomInt(LETTERS.length)];
  return `RB-${code}`;
}
