import { prisma } from "../../../config/prisma.js";

/**
 * Emails are unique only among accounts that log in with their email. Clients that log in with a username
 * may share one (e.g. the agency's own inbox, so login codes reach the agency for every such client).
 */

/** Matches no account: used where an email doesn't point at exactly one login. */
export const NO_USER_ID = "00000000-0000-0000-0000-000000000000";

/** The account that logs in with this email: the one without a username, else the only account using it. */
export async function loginUserIdByEmail(email: string): Promise<string | null> {
  const rows = await prisma.user.findMany({ where: { email }, select: { id: true, username: true }, take: 50 });
  const emailLogin = rows.find((row) => row.username === null);
  if (emailLogin) return emailLogin.id;
  return rows.length === 1 ? rows[0]!.id : null;
}

/** For accounts that log in with their email: is it already used by any other account? */
export async function emailTaken(email: string, exceptUserId?: string): Promise<boolean> {
  const row = await prisma.user.findFirst({
    where: { email, ...(exceptUserId ? { id: { not: exceptUserId } } : {}) },
    select: { id: true },
  });
  return row !== null;
}
