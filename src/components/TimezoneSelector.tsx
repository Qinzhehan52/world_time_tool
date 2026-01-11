import * as React from "react"
import { createPortal } from "react-dom"
import { Check, ChevronsUpDown, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { TimezoneService } from "@/services/timezone"
import { TimezoneInfo } from "@/types"
import { Button } from "./ui/Button"
import { Input } from "./ui/Input"

interface TimezoneSelectorProps {
  value: string;
  onChange: (value: string) => void;
  recentTimezones?: string[];
  className?: string;
}

export const TimezoneSelector: React.FC<TimezoneSelectorProps> = ({
  value,
  onChange,
  recentTimezones = [],
  className
}) => {
  const [open, setOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [dropdownStyle, setDropdownStyle] = React.useState<React.CSSProperties>({});
  
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const allTimezones = React.useMemo(() => TimezoneService.getAllTimezones(), []);

  // Filter timezones
  const filteredGroups = React.useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    const groups: Record<string, TimezoneInfo[]> = {};

    if (!query) {
       // Add recent
       if (recentTimezones.length > 0) {
         groups['Recent'] = recentTimezones.map(tz => 
           allTimezones.find(t => t.name === tz) || 
           { name: tz, offset: TimezoneService.getTimezoneOffset(tz), category: '常用' as any }
         ).filter(Boolean);
       }

       allTimezones.forEach(tz => {
         if (!groups[tz.category]) groups[tz.category] = [];
         groups[tz.category].push(tz);
       });
    } else {
        const matches = allTimezones.filter(tz => 
          tz.name.toLowerCase().includes(query) || 
          tz.offset.toLowerCase().includes(query)
        );
        
        matches.forEach(tz => {
             if (!groups[tz.category]) groups[tz.category] = [];
             groups[tz.category].push(tz);
        });
    }
    return groups;
  }, [allTimezones, searchQuery, recentTimezones]);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Check if click is on the dropdown (which is in portal) or the container
      const target = event.target as Node;
      const dropdownElement = document.getElementById('timezone-selector-dropdown');
      
      if (
        containerRef.current && 
        !containerRef.current.contains(target) && 
        dropdownElement && 
        !dropdownElement.contains(target)
      ) {
        setOpen(false);
      }
    };
    
    // Close on resize
    const handleResize = () => {
        if (open) setOpen(false);
    };

    // Close on scroll ONLY if it's not scrolling within the dropdown
    const handleScroll = (event: Event) => {
        if (!open) return;
        
        const dropdownElement = document.getElementById('timezone-selector-dropdown');
        const target = event.target as Node;
        
        // If the scroll event happened inside the dropdown, ignore it
        if (dropdownElement && target && (target === dropdownElement || dropdownElement.contains(target))) {
            return;
        }
        
        setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, true); // Capture phase for scrolling elements

    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("scroll", handleScroll, true);
    };
  }, [open]);

  React.useLayoutEffect(() => {
    if (open && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const spaceBelow = viewportHeight - rect.bottom;
        const spaceAbove = rect.top;
        
        // Default logic: prefer bottom, but flip if space is tight (< 250px) and top has more space
        const MIN_HEIGHT_NEEDED = 250;
        const shouldUseTop = spaceBelow < MIN_HEIGHT_NEEDED && spaceAbove > spaceBelow;
        
        const style: React.CSSProperties = {
            position: 'fixed',
            left: `${rect.left}px`,
            width: `${rect.width}px`,
            zIndex: 9999, // High z-index to be on top of everything
        };

        if (shouldUseTop) {
            style.bottom = `${viewportHeight - rect.top + 4}px`;
            style.maxHeight = `${Math.min(spaceAbove - 10, 400)}px`;
        } else {
            style.top = `${rect.bottom + 4}px`;
            style.maxHeight = `${Math.min(spaceBelow - 10, 400)}px`;
        }
        
        setDropdownStyle(style);
        
        // Focus input after render
        setTimeout(() => inputRef.current?.focus(), 50);
    } else {
        setSearchQuery("");
    }
  }, [open]);

  const handleSelect = (tz: string) => {
    onChange(tz);
    setOpen(false);
  };

  const selectedTimezone = allTimezones.find(t => t.name === value) || { name: value, offset: '' };

  const dropdownContent = (
    <div 
        id="timezone-selector-dropdown"
        className="fixed rounded-md border bg-white shadow-lg flex flex-col overflow-hidden"
        style={dropdownStyle}
    >
      <div className="p-2 border-b bg-white z-10 shrink-0">
        <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
            <Input
                ref={inputRef}
                placeholder="Search timezone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 h-9"
            />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-1 min-h-0">
         {Object.entries(filteredGroups).length === 0 ? (
             <div className="py-6 text-center text-sm text-slate-500">No timezones found.</div>
         ) : (
             Object.entries(filteredGroups).map(([category, timezones]) => (
                 <div key={category}>
                     <div className="px-2 py-1.5 text-xs font-semibold text-slate-500 bg-slate-50 sticky top-0">
                         {category}
                     </div>
                     {timezones.map(tz => (
                         <div
                            key={`${category}-${tz.name}`}
                            className={cn(
                                "relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-slate-100",
                                value === tz.name && "bg-slate-100 text-slate-900"
                            )}
                            onClick={() => handleSelect(tz.name)}
                         >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4 text-blue-600 shrink-0",
                                value === tz.name ? "opacity-100" : "opacity-0"
                              )}
                            />
                            <div className="flex flex-col min-w-0">
                                <span className="font-medium text-slate-700 truncate">{tz.name}</span>
                                <span className="text-xs text-slate-400">{tz.offset.replace('UTC', 'GMT')}</span>
                            </div>
                         </div>
                     ))}
                 </div>
             ))
         )}
      </div>
    </div>
  );

  return (
    <div className={cn("relative", className)} ref={containerRef}>
      <Button
        variant="outline"
        role="combobox"
        aria-expanded={open}
        className="w-full justify-between font-normal px-3"
        onClick={() => setOpen(!open)}
      >
        {value ? (
            <span className="truncate flex-1 text-left">
                {selectedTimezone.offset ? `(${selectedTimezone.offset.replace('UTC', 'GMT')}) ` : ''}
                {selectedTimezone.name}
            </span>
        ) : (
            <span className="text-slate-500">Select timezone...</span>
        )}
        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
      </Button>
      
      {open && createPortal(dropdownContent, document.body)}
    </div>
  )
}
