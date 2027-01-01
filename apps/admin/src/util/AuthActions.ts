'use server';

import { timingSafeEqual } from 'node:crypto';

export interface LoginResult {
   ok: boolean;
   error?: string;
}

/** Constant-time string comparison that does not leak length via early exit. */
function safeEqual(a: string, b: string): boolean {
   const bufA = Buffer.from(a);
   const bufB = Buffer.from(b);
   if (bufA.length !== bufB.length) {
      // Compare against itself so the call takes a similar amount of time.
      timingSafeEqual(bufA, bufA);
      return false;
   }
   return timingSafeEqual(bufA, bufB);
}

/**
 * Checks the admin credentials on the server against ADMIN_USERNAME /
 * ADMIN_PASSWORD. The values never reach the browser bundle.
 */
export async function verifyAdminLogin(
   username: string,
   password: string,
): Promise<LoginResult> {
   // Legacy NEXT_PUBLIC_* names are still read (server-side only) so older
   // deployments keep working until they move to ADMIN_USERNAME / ADMIN_PASSWORD.
   const expectedUser =
      process.env.ADMIN_USERNAME || process.env.NEXT_PUBLIC_USERNAME;
   const expectedPass =
      process.env.ADMIN_PASSWORD || process.env.NEXT_PUBLIC_PASSWORD;

   if (!expectedUser || !expectedPass) {
      console.error(
         'ADMIN_USERNAME / ADMIN_PASSWORD are not set; admin login is disabled.',
      );
      return { ok: false, error: 'Login is not configured on this server.' };
   }

   const userOk = safeEqual(String(username ?? ''), expectedUser);
   const passOk = safeEqual(String(password ?? ''), expectedPass);

   if (userOk && passOk) return { ok: true };
   return { ok: false, error: 'Invalid credentials.' };
}

/** Checks the master editor key on the server against MASTER_EDITOR_KEY. */
export async function verifyMasterKey(key: string): Promise<LoginResult> {
   const expected =
      process.env.MASTER_EDITOR_KEY ||
      process.env.NEXT_PUBLIC_MASTER_EDITOR_KEY;
   if (!expected) {
      return { ok: false, error: 'Master key is not configured.' };
   }
   return safeEqual(String(key ?? ''), expected)
      ? { ok: true }
      : { ok: false, error: 'Invalid key' };
}
