export interface ExtensionSettings {
  targetTimezones: string[];
  recentTimezones: string[];
  formatPattern: string;
  customFormats: string[];
  storageType: 'sync' | 'local';
}

export type TimezoneCategory = '常用' | '亚洲' | '欧洲' | '美洲' | '非洲' | '大洋洲' | '其他';

export interface TimezoneInfo {
  name: string;
  offset: string;
  category: TimezoneCategory;
}

export interface ConversionResult {
  timezone: string;
  localTime: Date;
  formattedTime: string;
  offset: string;
}

export const DEFAULT_SETTINGS: ExtensionSettings = {
  targetTimezones: ['Asia/Shanghai', 'America/New_York', 'Europe/London', 'Asia/Tokyo'],
  recentTimezones: ['Asia/Shanghai'],
  formatPattern: 'yyyy-MM-dd HH:mm:ss',
  customFormats: ['yyyy-MM-dd HH:mm:ss', 'yyyy/MM/dd HH:mm', 'HH:mm:ss', 'PPpp'],
  storageType: 'local',
};
