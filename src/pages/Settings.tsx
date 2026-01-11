import * as React from "react"
import { Layout } from "@/components/Layout"
import { TimezoneSelector } from "@/components/TimezoneSelector"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { StorageService } from "@/services/storage"
import { ExtensionSettings, DEFAULT_SETTINGS } from "@/types"
import { Trash2, Plus } from "lucide-react"

export default function Settings() {
  const [settings, setSettings] = React.useState<ExtensionSettings>(DEFAULT_SETTINGS);
  const [newTimezone, setNewTimezone] = React.useState<string>(Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [customFormat, setCustomFormat] = React.useState("");

  React.useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const s = await StorageService.getSettings();
    setSettings(s);
    setCustomFormat(s.formatPattern);
  };

  const handleAddTarget = async () => {
    if (settings.targetTimezones.includes(newTimezone)) return;
    const newTargets = [...settings.targetTimezones, newTimezone];
    const newSettings = { ...settings, targetTimezones: newTargets };
    await StorageService.saveSettings(newSettings);
    setSettings(newSettings);
  };

  const handleRemoveTarget = async (tz: string) => {
    const newTargets = settings.targetTimezones.filter(t => t !== tz);
    const newSettings = { ...settings, targetTimezones: newTargets };
    await StorageService.saveSettings(newSettings);
    setSettings(newSettings);
  };

  const handleFormatSelect = async (pattern: string) => {
    const newSettings = { ...settings, formatPattern: pattern };
    await StorageService.saveSettings(newSettings);
    setSettings(newSettings);
    setCustomFormat(pattern);
  };

  const handleCustomFormatBlur = async () => {
    if (customFormat !== settings.formatPattern) {
        const newSettings = { ...settings, formatPattern: customFormat };
        await StorageService.saveSettings(newSettings);
        setSettings(newSettings);
    }
  }

  return (
    <Layout>
      <div className="space-y-6">
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider border-b pb-1">Target Timezones</h2>
          <div className="flex gap-2">
            <TimezoneSelector 
              value={newTimezone} 
              onChange={setNewTimezone} 
            />
            <Button onClick={handleAddTarget} size="icon" variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
            {settings.targetTimezones.map(tz => (
              <div key={tz} className="flex items-center justify-between bg-white p-2 rounded border shadow-sm">
                <span className="text-sm font-medium truncate">{tz}</span>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400 hover:text-red-500 shrink-0" onClick={() => handleRemoveTarget(tz)}>
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider border-b pb-1">Time Format</h2>
          <div className="grid gap-2">
             {settings.customFormats.map(fmt => (
               <button 
                 key={fmt}
                 className={`text-left px-3 py-2 text-sm rounded border transition-colors ${settings.formatPattern === fmt ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium' : 'bg-white hover:bg-slate-50'}`}
                 onClick={() => handleFormatSelect(fmt)}
               >
                 {fmt}
               </button>
             ))}
             <div className="pt-2">
               <label className="text-xs text-slate-500 mb-1 block">Custom Pattern</label>
               <Input 
                 placeholder="e.g. yyyy-MM-dd HH:mm:ss" 
                 value={customFormat}
                 onChange={(e) => setCustomFormat(e.target.value)}
                 onBlur={handleCustomFormatBlur}
               />
             </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
