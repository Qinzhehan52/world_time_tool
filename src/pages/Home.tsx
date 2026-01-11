import * as React from "react"
import { Layout } from "@/components/Layout"
import { TimestampConverter } from "@/components/TimestampConverter"
import { DateTimeConverter } from "@/components/DateTimeConverter"
import { ConversionResults } from "@/components/ConversionResults"
import { StorageService } from "@/services/storage"
import { ExtensionSettings, DEFAULT_SETTINGS } from "@/types"
import { cn } from "@/lib/utils"

export default function Home() {
  const [mode, setMode] = React.useState<'timestamp' | 'datetime'>('timestamp');
  const [baseTime, setBaseTime] = React.useState<Date>(new Date());
  const [settings, setSettings] = React.useState<ExtensionSettings>(DEFAULT_SETTINGS);

  React.useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const s = await StorageService.getSettings();
    setSettings(s);
  };

  const handleTimezoneChange = async (tz: string) => {
    await StorageService.addRecentTimezone(tz);
    loadSettings();
  }

  const handleRemoveTargetTimezone = async (tz: string) => {
      const newTargets = settings.targetTimezones.filter(t => t !== tz);
      const newSettings = { ...settings, targetTimezones: newTargets };
      await StorageService.saveSettings(newSettings);
      setSettings(newSettings);
  }

  return (
    <Layout>
      <div className="flex border-b mb-4">
        <button
          className={cn(
            "flex-1 py-2 text-sm font-medium border-b-2 transition-colors outline-none",
            mode === 'timestamp' 
              ? "border-blue-600 text-blue-600" 
              : "border-transparent text-slate-500 hover:text-slate-700"
          )}
          onClick={() => setMode('timestamp')}
        >
          Timestamp
        </button>
        <button
          className={cn(
            "flex-1 py-2 text-sm font-medium border-b-2 transition-colors outline-none",
            mode === 'datetime' 
              ? "border-blue-600 text-blue-600" 
              : "border-transparent text-slate-500 hover:text-slate-700"
          )}
          onClick={() => setMode('datetime')}
        >
          Date & Time
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border mb-4">
        {mode === 'timestamp' ? (
          <TimestampConverter onConvert={setBaseTime} />
        ) : (
          <DateTimeConverter 
            onConvert={setBaseTime} 
            recentTimezones={settings.recentTimezones}
            onTimezoneChange={handleTimezoneChange}
          />
        )}
      </div>

      <ConversionResults 
        baseTime={baseTime}
        targetTimezones={settings.targetTimezones}
        formatPattern={settings.formatPattern}
        onRemoveTimezone={handleRemoveTargetTimezone}
      />
    </Layout>
  )
}
