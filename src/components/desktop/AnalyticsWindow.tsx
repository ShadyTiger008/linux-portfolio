"use client";

import React from "react";
import WindowFrame from "./WindowFrame";

export default function AnalyticsWindow() {
  const stats = [
    { label: "Daily Visitors", value: "1,248", change: "+12.4%", icon: "group" },
    { label: "Server Load", value: "32%", change: "-2.1%", icon: "dns" },
    { label: "Memory Usage", value: "8.4 GB", change: "STABLE", icon: "memory" },
    { label: "Response Time", value: "48ms", change: "-5ms", icon: "speed" },
  ];

  return (
    <WindowFrame
      id="analytics"
      title="System Analytics"
      icon="bar_chart"
      className="max-w-[950px] h-[600px]"
    >
      <div className="p-8 h-full bg-card/20 overflow-y-auto custom-scrollbar">
        <header className="mb-8">
          <h2 className="text-2xl font-black text-foreground tracking-tighter uppercase italic">Real-time Performance</h2>
          <p className="text-xs text-muted-foreground uppercase tracking-widest opacity-50">Monitoring ShadyOS Kernel Clusters</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="p-4 rounded-2xl bg-muted/30 border border-border group hover:border-shady-primary/40 transition-all">
              <div className="flex items-center justify-between mb-3">
                 <span className="material-symbols-outlined text-shady-primary text-[20px]">{stat.icon}</span>
                 <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${stat.change.startsWith('+') ? 'bg-emerald-500/10 text-emerald-400' : stat.change.startsWith('-') ? 'bg-red-500/10 text-red-400' : 'bg-shady-primary/10 text-shady-primary'}`}>
                    {stat.change}
                 </span>
              </div>
              <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest mb-1">{stat.label}</p>
              <p className="text-xl font-bold text-foreground font-mono">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           <div className="p-6 rounded-3xl bg-muted/20 border border-border h-64 relative overflow-hidden">
              <h3 className="text-xs font-bold text-foreground mb-6 uppercase tracking-widest">Network Traffic</h3>
              <div className="absolute inset-x-0 bottom-0 h-32 flex items-end gap-1 px-4 opacity-50">
                 {[40, 60, 45, 90, 65, 30, 80, 50, 70, 45, 30, 55, 75, 95, 40].map((h, i) => (
                   <div key={i} className="flex-1 bg-shady-primary rounded-t-sm" style={{ height: `${h}%` }} />
                 ))}
              </div>
           </div>
           <div className="p-6 rounded-3xl bg-muted/20 border border-border h-64 flex flex-col justify-between">
              <h3 className="text-xs font-bold text-foreground uppercase tracking-widest">Resource Allocation</h3>
              <div className="space-y-4">
                 {[
                   { label: "CPU CORE 1-4", val: 65 },
                   { label: "GPU ACCEL", val: 42 },
                   { label: "IO BUFFER", val: 88 }
                 ].map(item => (
                   <div key={item.label} className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-bold text-muted-foreground uppercase">
                         <span>{item.label}</span>
                         <span>{item.val}%</span>
                      </div>
                      <div className="w-full bg-muted h-1 rounded-full overflow-hidden">
                         <div className="bg-shady-primary h-full rounded-full" style={{ width: `${item.val}%` }} />
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </WindowFrame>
  );
}
