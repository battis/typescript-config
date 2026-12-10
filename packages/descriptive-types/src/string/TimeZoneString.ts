import { timeZonesNames } from '@vvo/tzdb';
import z from 'zod';

const schema = z.enum(timeZonesNames);

/** A string that represents an IANA time zone name */
export type TimeZoneString = z.infer<typeof schema>;

export function isTimeZoneString(value?: unknown): value is TimeZoneString {
  return schema.safeParse(value).success
}
