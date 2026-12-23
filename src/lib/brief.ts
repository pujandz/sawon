import { z } from 'zod';
import { KINDS, LIMITS, type Brief } from './brief-fields';

const text = ([min, max]: readonly [number, number]) => z.string().trim().min(min).max(max);

/** Checks what arrives at /api/brief/. Server only, so visitors do not download the validator. */
export const briefSchema: z.ZodType<Brief> = z.object({
  kind: z.enum(KINDS.map(([value]) => value)),
  name: text(LIMITS.name),
  contact: text(LIMITS.contact),
  website: text(LIMITS.website),
  message: text(LIMITS.message),
  /** Hidden from people. Bots fill it in, and the brief is dropped. */
  extra: z.string().max(200),
});
