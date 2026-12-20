import z from 'zod';

const schema = z.url();

/** A string that is a URL */
export type URLString = z.infer<typeof schema>;

export function isURLString(value?: unknown): value is URLString {
  return schema.safeParse(value).success;
}
