import { TimezoneInfo, TimezoneCategory } from '../types';

export class TimezoneService {
  static getAllTimezones(): TimezoneInfo[] {
    // Check if supportedValuesOf is available (ES2022)
    // @ts-ignore
    if (typeof Intl.supportedValuesOf !== 'function') {
      // Fallback or partial list if needed, but Chrome supports it.
      return [];
    }
    
    // @ts-ignore
    const timezones = Intl.supportedValuesOf('timeZone') as string[];
    
    return timezones.map(tz => {
      const offset = this.getTimezoneOffset(tz);
      return {
        name: tz,
        offset,
        category: this.getCategory(tz)
      };
    });
  }

  static getCategory(timezone: string): TimezoneCategory {
    const [region] = timezone.split('/');
    switch (region) {
      case 'Asia': return '亚洲';
      case 'Europe': return '欧洲';
      case 'America': 
      case 'US':
      case 'Canada':
      case 'Brazil':
      case 'Mexico':
      case 'Chile':
        return '美洲';
      case 'Africa': return '非洲';
      case 'Australia': 
      case 'Pacific': 
      case 'Antarctica':
        return '大洋洲';
      case 'Atlantic':
      case 'Indian':
      case 'Arctic':
        return '其他';
      default: return '其他';
    }
  }

  static getTimezoneOffset(timezone: string): string {
    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        timeZoneName: 'longOffset'
      });
      const parts = formatter.formatToParts(now);
      const offsetPart = parts.find(p => p.type === 'timeZoneName');
      // Returns something like "GMT-05:00" or "GMT+08:00"
      return offsetPart ? offsetPart.value.replace('GMT', 'UTC') : 'UTC+00:00';
    } catch (e) {
      return 'UTC+00:00';
    }
  }
  
  static getUserTimezone(): string {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
}
