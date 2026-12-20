import z from 'zod';

/** A string that is an email address */
export type EmailString = string;

export function isEmailString(value: unknown): value is EmailString {
  return z.email().safeParse(value).success;
}
