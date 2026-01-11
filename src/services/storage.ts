import { ExtensionSettings, DEFAULT_SETTINGS } from '../types';

export class StorageService {
  private static isExtension = typeof chrome !== 'undefined' && !!chrome.storage;

  static async getSettings(): Promise<ExtensionSettings> {
    if (this.isExtension) {
      try {
        // Try to read from local first as it is the default preferred
        const localResult = await chrome.storage.local.get('settings');
        if (localResult.settings) {
          return { ...DEFAULT_SETTINGS, ...localResult.settings };
        }
        // Check sync if not in local
        const syncResult = await chrome.storage.sync.get('settings');
        if (syncResult.settings) {
           return { ...DEFAULT_SETTINGS, ...syncResult.settings };
        }
      } catch (e) {
        console.error('Failed to load settings from chrome storage', e);
      }
      return DEFAULT_SETTINGS;
    } else {
      const stored = localStorage.getItem('settings');
      return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS;
    }
  }

  static async saveSettings(settings: ExtensionSettings): Promise<void> {
    if (this.isExtension) {
      try {
        if (settings.storageType === 'sync') {
          await chrome.storage.sync.set({ settings });
          // Also save to local as cache/backup
          await chrome.storage.local.set({ settings });
        } else {
          await chrome.storage.local.set({ settings });
        }
      } catch (e) {
        console.error('Failed to save settings to chrome storage', e);
      }
    } else {
      localStorage.setItem('settings', JSON.stringify(settings));
    }
  }

  static async addRecentTimezone(timezone: string): Promise<void> {
    const settings = await this.getSettings();
    const recents = settings.recentTimezones.filter(tz => tz !== timezone);
    recents.unshift(timezone);
    // Limit to 10
    if (recents.length > 10) recents.pop();
    
    await this.saveSettings({ ...settings, recentTimezones: recents });
  }
}
