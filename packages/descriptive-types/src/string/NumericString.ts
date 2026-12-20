import z from 'zod';

const schema = z
  .string()
  .refine((val) => val.trim() !== '' && !Number.isNaN(Number(val)));

/** A string that is a number */
export type NumericString = z.infer<typeof schema>;

export function isNumericString(value?: unknown): value is NumericString {
  return schema.safeParse(value).success;
}
