import z from 'zod';

const schema = z.string().refine((val) => {
  if (val.trim() !== '') {
    try {
      JSON.parse(val);
      return true;
    } catch (_) {}
  }
  return false;
});

/** A string that is valid JSON */
export type JSONString = z.infer<typeof schema>;

export function isJSONString(value?: unknown): value is JSONString {
  return schema.safeParse(value).success;
}
