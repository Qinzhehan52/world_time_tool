import { format, formatInTimeZone, toZonedTime } from 'date-fns-tz';
import { fromUnixTime } from 'date-fns';

export class TimeConversionService {
  static convertTimestamp(timestamp: number): Date {
    // Detect seconds or milliseconds
    // Usually < 10000000000 is seconds (up to year 2286)
    const isSeconds = timestamp < 10000000000;
    return isSeconds ? fromUnixTime(timestamp) : new Date(timestamp);
  }

  static convertToTimezone(date: Date, timezone: string): Date {
    return toZonedTime(date, timezone);
  }

  static formatTime(date: Date, pattern: string, timezone?: string): string {
    if (timezone) {
      return formatInTimeZone(date, timezone, pattern);
    }
    return format(date, pattern);
  }

  static detectTimestampType(timestamp: number): 'seconds' | 'milliseconds' {
    return timestamp < 10000000000 ? 'seconds' : 'milliseconds';
  }
}
