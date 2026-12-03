import { createHash } from 'node:crypto';

const DAY_MS = 24 * 60 * 60 * 1000;
export const SESSION_COOKIE = 'SessionCookie';
export const MAX_SESSION_AGE_MS = 30 * DAY_MS;
export const MAX_SESSION_IDLE_MS = 7 * DAY_MS;

export function hashSessionToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
