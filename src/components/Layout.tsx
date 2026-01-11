import * as React from "react"
import { Settings, Clock, ArrowLeft } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { Button } from "./ui/Button"

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isSettings = location.pathname === '/settings';

  return (
    <div className="min-w-[360px] min-h-[500px] bg-slate-50 text-slate-900 flex flex-col font-sans">
      <header className="flex items-center justify-between px-4 py-3 bg-blue-700 text-white shadow-md sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          <h1 className="text-lg font-semibold tracking-wide">World Time</h1>
        </div>
        <Link to={isSettings ? "/" : "/settings"}>
          <Button variant="ghost" size="icon" className="text-white hover:bg-blue-600 hover:text-white">
            {isSettings ? <ArrowLeft className="w-5 h-5" /> : <Settings className="w-5 h-5" />}
          </Button>
        </Link>
      </header>
      <main className="flex-1 p-4 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
