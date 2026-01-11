import * as React from "react"
import { Copy, Trash2 } from "lucide-react"
import { TimeConversionService } from "@/services/time"
import { TimezoneService } from "@/services/timezone"
import { Button } from "./ui/Button"
import { cn } from "@/lib/utils"

interface ConversionResultsProps {
  baseTime: Date;
  targetTimezones: string[];
  formatPattern: string;
  onRemoveTimezone?: (tz: string) => void;
}

export const ConversionResults: React.FC<ConversionResultsProps> = ({ 
  baseTime, 
  targetTimezones, 
  formatPattern,
  onRemoveTimezone
}) => {
  const [copied, setCopied] = React.useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-3 mt-4">
      <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Conversion Results</h3>
      <div className="grid gap-3">
        {targetTimezones.map((tz) => {
          const timeStr = TimeConversionService.formatTime(baseTime, formatPattern, tz);
          const offset = TimezoneService.getTimezoneOffset(tz);
          const id = `${tz}-${timeStr}`;

          return (
            <div key={tz} className="bg-white p-3 rounded-lg border shadow-sm flex items-center justify-between group hover:border-blue-300 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-slate-900 truncate" title={tz}>{tz}</span>
                  <span className="text-xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{offset.replace('UTC', 'GMT')}</span>
                </div>
                <div className="text-lg text-blue-700 font-mono font-medium truncate" title={timeStr}>
                  {timeStr}
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-slate-400 hover:text-blue-600"
                  onClick={() => handleCopy(timeStr, id)}
                  title="Copy time"
                >
                  <Copy className={cn("w-4 h-4", copied === id && "text-green-500")} />
                </Button>
                {onRemoveTimezone && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-slate-400 hover:text-red-600"
                    onClick={() => onRemoveTimezone(tz)}
                    title="Remove timezone"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          );
        })}
        {targetTimezones.length === 0 && (
          <div className="text-center py-8 text-slate-400 bg-slate-50 rounded-lg border border-dashed">
            No target timezones selected. Add some in settings!
          </div>
        )}
      </div>
    </div>
  )
}
