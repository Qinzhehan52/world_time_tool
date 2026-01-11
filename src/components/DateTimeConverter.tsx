import * as React from "react"
import { TimezoneSelector } from "./TimezoneSelector"
import { Input } from "./ui/Input"
import { fromZonedTime, formatInTimeZone } from "date-fns-tz"
import { format, getUnixTime } from "date-fns"
import { Copy } from "lucide-react"
import { Button } from "./ui/Button"
import { cn } from "@/lib/utils"

interface DateTimeConverterProps {
  onConvert: (date: Date) => void;
  recentTimezones: string[];
  onTimezoneChange: (tz: string) => void;
  defaultTimezone?: string;
}

export const DateTimeConverter: React.FC<DateTimeConverterProps> = ({ 
  onConvert, 
  recentTimezones,
  onTimezoneChange,
  defaultTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone
}) => {
  const [dateStr, setDateStr] = React.useState(format(new Date(), 'yyyy-MM-dd'));
  const [timeStr, setTimeStr] = React.useState(format(new Date(), 'HH:mm:ss'));
  const [timezone, setTimezone] = React.useState(defaultTimezone);
  const [timestamp, setTimestamp] = React.useState<{sec: number, ms: number} | null>(null);
  const [copied, setCopied] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (dateStr && timeStr && timezone) {
        try {
            // Construct ISO-like string
            const dateTimeString = `${dateStr}T${timeStr}`;
            // If user only enters HH:mm, fromZonedTime handles it, but better to be safe with full string
            const date = fromZonedTime(dateTimeString, timezone);
            if (!isNaN(date.getTime())) {
                onConvert(date);
                setTimestamp({
                    sec: getUnixTime(date),
                    ms: date.getTime()
                });
            }
        } catch (e) {
            // ignore invalid parse
        }
    }
  }, [dateStr, timeStr, timezone, onConvert]);

  const handleTzChange = (newTz: string) => {
    setTimezone(newTz);
    onTimezoneChange(newTz);
  }

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handlePaste = async () => {
    try {
        const text = await navigator.clipboard.readText();
        // Try to parse text as date
        // Supported formats: ISO strings, common date strings
        const date = new Date(text);
        if (!isNaN(date.getTime())) {
             // Check if the pasted text has explicit timezone info (Z, GMT, UTC, or offset like +08:00)
             // If it has timezone, we treat it as an absolute time and convert it to the selected 'Source Timezone' context.
             // If it does NOT have timezone (e.g. "2023-01-01 12:00"), we assume the user means "12:00" literally,
             // so we extract the local numbers (because new Date() parsed it as local).
             
             const hasTimezoneInfo = /(Z|GMT|UTC|[+\-]\d{2}:?\d{2}(?::\d{2})?)$/i.test(text.trim());
             
             if (hasTimezoneInfo) {
                 // Absolute time -> Convert to selected timezone
                 setDateStr(formatInTimeZone(date, timezone, 'yyyy-MM-dd'));
                 setTimeStr(formatInTimeZone(date, timezone, 'HH:mm:ss'));
             } else {
                 // Local/Literal time -> Keep the numbers
                 // format() uses local system timezone, which matches how new Date() parsed the non-timezone string
                 setDateStr(format(date, 'yyyy-MM-dd'));
                 setTimeStr(format(date, 'HH:mm:ss'));
             }
        }
    } catch (e) {
        console.error('Failed to parse date from clipboard', e);
    }
  };

  const handleNow = () => {
    const now = new Date();
    setDateStr(formatInTimeZone(now, timezone, 'yyyy-MM-dd'));
    setTimeStr(formatInTimeZone(now, timezone, 'HH:mm:ss'));
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500">Date</label>
          <Input 
            type="date" 
            value={dateStr} 
            onChange={(e) => setDateStr(e.target.value)} 
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500">Time</label>
          <Input 
            type="time" 
            step="1"
            value={timeStr} 
            onChange={(e) => setTimeStr(e.target.value)} 
          />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-500">Source Timezone</label>
        <TimezoneSelector 
            value={timezone} 
            onChange={handleTzChange} 
            recentTimezones={recentTimezones}
        />
      </div>

      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={handleNow} className="flex-1">Now</Button>
        <Button variant="outline" size="sm" onClick={handlePaste} className="flex-1">Paste Date</Button>
      </div>

      {timestamp && (
        <div className="pt-2 border-t mt-2">
            <label className="text-xs font-medium text-slate-500 mb-2 block">Generated Timestamps</label>
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-2 rounded border flex items-center justify-between group">
                    <div>
                        <div className="text-[10px] text-slate-400 uppercase">Seconds</div>
                        <div className="font-mono text-sm font-medium text-slate-700">{timestamp.sec}</div>
                    </div>
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleCopy(timestamp.sec.toString(), 'sec')}
                    >
                        <Copy className={cn("w-3 h-3", copied === 'sec' && "text-green-500")} />
                    </Button>
                </div>
                <div className="bg-slate-50 p-2 rounded border flex items-center justify-between group">
                    <div>
                        <div className="text-[10px] text-slate-400 uppercase">Milliseconds</div>
                        <div className="font-mono text-sm font-medium text-slate-700">{timestamp.ms}</div>
                    </div>
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleCopy(timestamp.ms.toString(), 'ms')}
                    >
                        <Copy className={cn("w-3 h-3", copied === 'ms' && "text-green-500")} />
                    </Button>
                </div>
            </div>
        </div>
      )}
    </div>
  )
}
