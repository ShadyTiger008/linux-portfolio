"use client";

import { useEffect, useState } from "react";
import { useOS, AppId } from "@/context/OSContext";

export default function Taskbar() {
  const { windows, openWindow, focusedWindow, minimizeWindow } = useOS();
  const [time, setTime] = useState(new Date());
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const apps = [
    { id: "terminal" as const, name: "Terminal", icon: "terminal" },
    { id: "explorer" as const, name: "Explorer", icon: "folder" },
    { id: "analytics" as const, name: "Analytics", icon: "bar_chart" },
    { id: "settings" as const, name: "Settings", icon: "settings" },
  ];

  const handleAppClick = (id: AppId) => {
    const state = windows[id];
    if (state.isOpen && state.isFocused && !state.isMinimized) {
      minimizeWindow(id);
    } else {
      openWindow(id);
    }
  };

  return (
    <footer className="h-12 bg-sidebar/95 backdrop-blur-md border-t border-border flex items-center justify-between px-4 z-[200] relative">
      {/* ── Start Menu ── */}
      {isStartMenuOpen && (
        <div className="absolute bottom-14 left-4 w-72 bg-card/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl p-4 animate-in slide-in-from-bottom-5 fade-in duration-300 z-[300]">
          <div className="flex items-center gap-4 mb-6 p-2 rounded-xl bg-primary/5 border border-shady-primary/20">
             <div className="w-10 h-10 rounded-full bg-shady-primary flex items-center justify-center text-black font-bold">DT</div>
             <div className="flex flex-col">
                <span className="text-sm font-bold text-foreground uppercase tracking-tighter">dev_user</span>
                <span className="text-[10px] text-shady-primary font-mono font-bold">ROOT SESSION</span>
             </div>
          </div>
          
          <div className="space-y-1">
             <span className="text-[10px] text-muted-foreground uppercase font-mono px-2 mb-2 block font-bold tracking-widest">Pinned Applications</span>
             {apps.map(app => (
               <button 
                key={app.id}
                onClick={() => { openWindow(app.id); setIsStartMenuOpen(false); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-shady-primary/10 hover:text-shady-primary transition-all text-muted-foreground group"
               >
                 <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">{app.icon}</span>
                 <span className="text-[11px] font-bold uppercase tracking-tight">{app.name}</span>
               </button>
             ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border flex items-center justify-between px-2">
             <button className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-lg transition-colors text-muted-foreground" title="Shutdown">
               <span className="material-symbols-outlined text-[20px]">power_settings_new</span>
             </button>
             <button className="p-2 hover:bg-shady-primary/20 hover:text-shady-primary rounded-lg transition-colors text-muted-foreground" title="Lock">
               <span className="material-symbols-outlined text-[20px]">lock_person</span>
             </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 h-full">
        {/* Start Button */}
        <button 
          onClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
          className={`h-9 w-9 rounded-lg flex items-center justify-center transition-all duration-300 group ${
            isStartMenuOpen ? "bg-foreground text-background shadow-[0_0_20px_rgba(var(--foreground),0.4)] scale-110" : "bg-shady-primary text-black hover:shadow-[0_0_15px_rgba(6,249,156,0.4)]"
          }`}
        >
          <span className={`material-symbols-outlined text-[20px] font-bold ${isStartMenuOpen ? "" : "animate-pulse"}`}>
            rocket_launch
          </span>
        </button>

        <div className="w-[1px] h-6 bg-border mx-2" />

        {/* App Indicators */}
        <div className="flex items-center gap-2">
          {apps.map((app) => {
            const state = windows[app.id];
            if (!state.isOpen) return null;
            const isFocused = focusedWindow === app.id;

            return (
              <button
                key={app.id}
                onClick={() => handleAppClick(app.id)}
                className={`h-9 px-3 rounded-lg flex items-center gap-2 transition-all duration-200 border ${
                  isFocused
                    ? "bg-shady-primary/10 border-shady-primary/50 text-shady-primary ring-1 ring-shady-primary/20 shadow-[0_0_10px_rgba(6,249,156,0.1)]"
                    : "bg-muted/30 border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                } ${state.isMinimized ? "opacity-50 grayscale-[0.5]" : ""}`}
                title={app.name}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {app.icon}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-tight hidden md:block">
                  {app.name}
                </span>
                <div className={`w-1 h-1 rounded-full transition-all ${isFocused ? "bg-shady-primary shadow-[0_0_5px_rgba(6,249,156,0.5)] scale-110" : state.isMinimized ? "bg-muted-foreground/30" : "bg-muted-foreground/50"}`} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-4 text-muted-foreground">
        {/* System Tray */}
        <div className="hidden sm:flex items-center gap-3 px-3 py-1 bg-muted/20 rounded-full border border-border">
          <span className="material-symbols-outlined text-[16px] hover:text-shady-primary cursor-pointer transition-all active:scale-90" title="WiFi: Online">
            wifi
          </span>
          <span className="material-symbols-outlined text-[16px] hover:text-shady-primary cursor-pointer transition-all active:scale-90" title="Volume: 80%">
            volume_up
          </span>
          <span className="material-symbols-outlined text-[16px] scale-x-[-1] hover:text-shady-primary cursor-pointer transition-all active:scale-90" title="Battery: 72%">
            battery_horiz_075
          </span>
          <div className="w-[1px] h-3 bg-border mx-1" />
          <span className="material-symbols-outlined text-[16px] hover:text-shady-primary cursor-pointer transition-all active:scale-90" title="Notifications">
            notifications
          </span>
        </div>

        {/* Clock */}
        <div className="flex flex-col items-end px-2 select-none min-w-[70px]">
          <span className="text-[11px] font-bold text-foreground tabular-nums">
            {formatTime(time)}
          </span>
          <span className="text-[9px] text-muted-foreground font-mono tracking-tighter uppercase">
            {time.toLocaleDateString([], { month: "short", day: "2-digit" })}
          </span>
        </div>
      </div>
    </footer>
  );
}
