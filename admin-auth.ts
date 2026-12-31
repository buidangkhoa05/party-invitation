import { scryptSync, timingSafeEqual } from 'node:crypto';

// One-way scrypt hash of the admin password. Used by the dev server only, never sent to the browser.
const SALT = '5d521b0437f2da44ac0f323e41637708';
const HASH = Buffer.from('28b85df57174cbdb6bf997ad3d6a4d0fa226254d55a147463dc53ff5dc905300dd2c429da63d45fd4258d5ddf4d93a8500c2f883629b53f463e75f8daaa770e6', 'hex');

export function isAdminPassword(password: unknown): boolean {
  return typeof password === 'string' && timingSafeEqual(scryptSync(password, SALT, HASH.length), HASH);
}
