import path from 'node:path';
import isValidPath from 'is-valid-path';
import z from 'zod';

const schema = z.string().refine((val) => {
  if (val.trim() !== '') {
    try {
      path.parse(val);
      return true;
    } catch (_) {}
  }
  return false;
});

/** A string that represents a file path */
export type PathString = z.infer<typeof schema>;

export function isPathString(value?: unknown): value is PathString {
  return schema.safeParse(value).success;
}
