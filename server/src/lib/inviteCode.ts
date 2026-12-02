import { randomBytes } from 'node:crypto';

const INVITE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const INVITE_LENGTH = 8;

/**
 * Generates an 8-character URL-safe uppercase alphanumeric invite code
 * using uniform bit masking over 32 ambiguity-free characters.
 */
export function generateInviteCode(): string {
  const bytes = randomBytes(INVITE_LENGTH);
  let code = '';
  for (let i = 0; i < INVITE_LENGTH; i += 1) {
    code += INVITE_ALPHABET[bytes[i] & 31];
  }
  return code;
}
