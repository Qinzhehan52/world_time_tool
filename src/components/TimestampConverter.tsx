import * as React from "react"
import { Input } from "./ui/Input"
import { Button } from "./ui/Button"

interface TimestampConverterProps {
  onConvert: (date: Date) => void;
}

export const TimestampConverter: React.FC<TimestampConverterProps> = ({ onConvert }) => {
  const [secValue, setSecValue] = React.useState<string>("");
  const [msValue, setMsValue] = React.useState<string>("");
  const [error, setError] = React.useState<string | null>(null);

  const updateTime = (ms: number) => {
    const date = new Date(ms);
    if (!isNaN(date.getTime())) {
        onConvert(date);
        setError(null);
    } else {
        setError("Invalid timestamp");
    }
  };

  const handleSecChange = (val: string) => {
    setSecValue(val);
    if (!val) {
        setMsValue("");
        return;
    }
    // Allow typing, only sync if it looks like a number
    if (/^-?\d*$/.test(val)) {
        const num = Number(val);
        const ms = num * 1000;
        setMsValue(ms.toString());
        updateTime(ms);
    }
  };

  const handleMsChange = (val: string) => {
    setMsValue(val);
    if (!val) {
        setSecValue("");
        return;
    }
    if (/^-?\d*$/.test(val)) {
        const num = Number(val);
        const sec = Math.floor(num / 1000);
        setSecValue(sec.toString());
        updateTime(num);
    }
  };

  const handleNow = () => {
    const now = Date.now();
    setMsValue(now.toString());
    setSecValue(Math.floor(now / 1000).toString());
    updateTime(now);
  }

  const handleClear = () => {
      setSecValue("");
      setMsValue("");
      setError(null);
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text && !isNaN(Number(text))) {
        const num = Number(text);
        // Guess type based on magnitude (year 2286 check like before)
        // 10 digits is seconds (~1973 to ~2286)
        // 13 digits is ms
        if (Math.abs(num) < 10000000000) {
            handleSecChange(text);
        } else {
            handleMsChange(text);
        }
      }
    } catch (e) {
      console.error('Failed to read clipboard', e);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="space-y-1">
            <label className="text-xs font-medium text-slate-500">Seconds</label>
            <Input 
                placeholder="Unix timestamp (seconds)" 
                value={secValue} 
                onChange={(e) => handleSecChange(e.target.value)}
                className={error ? "border-red-500" : ""}
            />
        </div>
        <div className="space-y-1">
            <label className="text-xs font-medium text-slate-500">Milliseconds</label>
            <Input 
                placeholder="Unix timestamp (milliseconds)" 
                value={msValue} 
                onChange={(e) => handleMsChange(e.target.value)}
                className={error ? "border-red-500" : ""}
            />
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
      
      <div className="flex gap-2 pt-1">
         <Button variant="outline" size="sm" onClick={handleNow} className="flex-1">Now</Button>
         <Button variant="outline" size="sm" onClick={handleClear} className="flex-1">Clear</Button>
         <Button variant="outline" size="sm" onClick={handlePaste} className="flex-1">Paste</Button>
      </div>
    </div>
  )
}
