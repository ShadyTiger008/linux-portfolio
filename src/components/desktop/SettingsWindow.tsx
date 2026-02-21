"use client";

import React, { useState } from "react";
import { useTheme } from "next-themes";
import { useOS } from "@/context/OSContext";
import WindowFrame from "./WindowFrame";

export default function SettingsWindow() {
  const [activeTab, setActiveTab] = useState("Appearance");
  const { theme, setTheme } = useTheme();
  const { accentColor, setAccentColor, systemFont, setSystemFont } = useOS();

  const tabs = [
    { id: "Appearance", icon: "palette", label: "Appearance" },
    { id: "Network", icon: "wifi", label: "Network" },
    { id: "Keyboard", icon: "keyboard", label: "Keyboard" },
    { id: "AI Engine", icon: "cognition", label: "AI Engine" },
    { id: "About", icon: "info", label: "About" },
  ];

  const accentColors = [
    { name: "Neon Mint", hex: "#06f99c" },
    { name: "Sky Blue", hex: "#3b82f6" },
    { name: "Royal Purple", hex: "#a855f7" },
    { name: "Vibrant Orange", hex: "#f97316" },
    { name: "Power Pink", hex: "#ec4899" },
  ];

  const systemFonts = [
    { name: "Inter", stack: "var(--font-geist-sans)", desc: "Modern Sans-serif (Default)" },
    { name: "JetBrains Mono", stack: "var(--font-geist-mono)", desc: "Technical Monospace" },
  ];

  return (
    <WindowFrame
      id="settings"
      title="System Settings — ShadyOS"
      icon="settings"
      className="max-w-[1000px] h-[75vh]"
    >
      <div className="flex h-full overflow-hidden">
        {/* ── Sidebar ── */}
        <aside className="w-64 bg-sidebar border-r border-border flex flex-col p-4 shrink-0">
          <div className="flex items-center gap-4 mb-8 p-3 bg-muted/40 rounded-2xl border border-border shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-shady-primary flex items-center justify-center text-black font-black text-xl shadow-lg transition-colors">S</div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-foreground">ShadyOS</span>
              <span className="text-[9px] text-muted-foreground font-mono">v2.4.0-NIGHTLY</span>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary border border-shady-primary/20"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <span className={`material-symbols-outlined text-[22px] transition-colors ${activeTab === tab.id ? "fill-1 font-bold text-shady-primary" : "group-hover:text-shady-primary"}`}>
                  {tab.icon}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-widest">{tab.label}</span>
              </button>
            ))}
          </nav>

          <footer className="mt-auto pt-4 border-t border-border">
            <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent transition-colors cursor-pointer group">
              <div className="w-8 h-8 rounded-full bg-shady-primary/20 flex items-center justify-center text-shady-primary transition-colors">
                <span className="material-symbols-outlined text-sm">person</span>
              </div>
              <div className="flex flex-col">
                 <span className="text-[10px] font-bold text-foreground uppercase tracking-tighter">dev_user</span>
                 <span className="text-[9px] text-shady-primary font-mono font-bold transition-colors">SUPERUSER</span>
              </div>
            </div>
          </footer>
        </aside>

        {/* ── Main Content ── */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-card/10">
          <header className="mb-10 flex items-end justify-between border-b border-border pb-6">
            <div>
              <h1 className="text-3xl font-black text-foreground mb-1 tracking-tighter uppercase italic">{activeTab}</h1>
              <p className="text-xs text-muted-foreground uppercase tracking-widest opacity-70">Customize your {activeTab.toLowerCase()} preferences.</p>
            </div>
            <button className="text-[10px] font-bold text-shady-primary hover:text-foreground transition-all border border-border px-4 py-2 rounded-xl bg-muted/40 uppercase tracking-widest">Reset Defaults</button>
          </header>

          <div className="max-w-2xl">
            {activeTab === "Appearance" && (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-400">
                    {/* Theme Section */}
                    <section>
                         <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-6">Interface Theme</h3>
                         <div className="grid grid-cols-3 gap-4">
                            {[
                                { id: "dark", label: "Dark", bg: "bg-[#141821]" },
                                { id: "light", label: "Light", bg: "bg-[#f8fafc]" },
                                { id: "system", label: "Auto", bg: "bg-gradient-to-r from-[#141821] to-[#f8fafc]" }
                            ].map((t) => (
                                <button 
                                    key={t.id}
                                    onClick={() => setTheme(t.id)}
                                    className={`relative flex flex-col gap-3 p-2 rounded-2xl border-2 transition-all group ${
                                        theme === t.id ? "border-shady-primary bg-shady-primary/5" : "border-border bg-muted/20 hover:border-muted-foreground/30"
                                    }`}
                                >
                                    <div className={`aspect-video w-full rounded-xl shadow-inner border border-border/50 overflow-hidden relative ${t.bg}`}>
                                       {t.id === 'dark' && (
                                          <div className="p-2 space-y-1 opacity-40">
                                            <div className="h-2 w-1/2 bg-slate-700 rounded-sm" />
                                            <div className="h-6 w-full bg-slate-800 rounded-md" />
                                          </div>
                                       )}
                                       {t.id === 'light' && (
                                          <div className="p-2 space-y-1 opacity-40">
                                            <div className="h-2 w-1/2 bg-slate-300 rounded-sm" />
                                            <div className="h-6 w-full bg-white rounded-md border border-slate-200" />
                                          </div>
                                       )}
                                    </div>
                                    <span className="text-[10px] font-bold px-1 uppercase tracking-widest text-foreground">{t.label}</span>
                                    {theme === t.id && (
                                        <div className="absolute top-2 right-2">
                                            <span className="material-symbols-outlined text-shady-primary text-[18px] fill-1 font-bold">check_circle</span>
                                        </div>
                                    )}
                                </button>
                            ))}
                         </div>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Accent Color Section */}
                        <section className="space-y-4">
                            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Accent Color</h3>
                            <div className="flex flex-wrap gap-3">
                                {accentColors.map((color) => (
                                    <button
                                        key={color.hex}
                                        onClick={() => setAccentColor(color.hex)}
                                        className={`w-10 h-10 rounded-full transition-all flex items-center justify-center hover:scale-110 active:scale-95 border-2 ${
                                            accentColor === color.hex 
                                            ? "border-foreground shadow-[0_0_15px_rgba(var(--foreground),0.2)] scale-110" 
                                            : "border-transparent"
                                        }`}
                                        style={{ backgroundColor: color.hex }}
                                        title={color.name}
                                    >
                                        {accentColor === color.hex && (
                                            <span className="material-symbols-outlined text-white text-[18px] font-bold drop-shadow-md">check</span>
                                        )}
                                    </button>
                                ))}
                                <button className="w-10 h-10 rounded-full border-2 border-dashed border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all">
                                    <span className="material-symbols-outlined text-[20px]">add</span>
                                </button>
                            </div>
                        </section>

                        {/* System Font Section */}
                        <section className="space-y-4">
                            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">System Font</h3>
                            <div className="space-y-2">
                                {systemFonts.map((font) => (
                                    <label 
                                        key={font.name}
                                        onClick={() => setSystemFont(font.name)}
                                        className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer group ${
                                            systemFont === font.name 
                                            ? "border-shady-primary bg-shady-primary/5" 
                                            : "border-border bg-muted/20 hover:border-muted-foreground/30"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-lg font-bold w-8 text-center" style={{ fontFamily: font.stack }}>Aa</span>
                                            <div className="flex flex-col">
                                                <span className={`text-[11px] font-bold uppercase tracking-tight ${systemFont === font.name ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>{font.name}</span>
                                                <span className="text-[9px] text-muted-foreground/60">{font.desc}</span>
                                            </div>
                                        </div>
                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${systemFont === font.name ? "border-shady-primary bg-shady-primary" : "border-border"}`}>
                                            {systemFont === font.name && <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm" />}
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Effects Section */}
                    <section className="space-y-6 pt-10 border-t border-border">
                        <div className="flex items-center justify-between p-5 rounded-2xl bg-muted/30 border border-border group hover:border-shady-primary/40 transition-all">
                            <div className="flex flex-col gap-1">
                                <span className="text-[11px] font-bold text-foreground uppercase tracking-[0.15em]">Subtle Grid Texture</span>
                                <span className="text-[10px] text-muted-foreground">Adds an engineering alignment grid to the workspace</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-muted-foreground/20 rounded-full peer peer-checked:bg-shady-primary after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full shadow-inner"></div>
                            </label>
                        </div>
                        
                        <div className="p-6 rounded-2xl bg-muted/30 border border-border space-y-5">
                            <div className="flex items-center justify-between">
                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] font-bold text-foreground uppercase tracking-[0.15em]">Window Transparency</span>
                                    <span className="text-[10px] text-muted-foreground">Adjust system-wide backdrop blur intensity</span>
                                </div>
                                <div className="px-3 py-1 rounded bg-shady-primary/10 border border-shady-primary/30">
                                    <span className="text-[10px] font-black font-mono text-shady-primary">85%</span>
                                </div>
                            </div>
                            <div className="relative pt-2">
                                <input type="range" className="w-full h-1.5 bg-border rounded-full appearance-none cursor-pointer accent-shady-primary" min="50" max="100" defaultValue="85" />
                                <div className="flex justify-between mt-3 text-[9px] text-muted-foreground font-black uppercase tracking-widest opacity-50">
                                    <span>Opaque</span>
                                    <span>High Blur</span>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}

            {/* Other tabs placeholders remain consistent with the new theme */}
            {activeTab !== "Appearance" && (
                <div className="flex flex-col items-center justify-center py-20 opacity-30 animate-in fade-in duration-500">
                    <span className="material-symbols-outlined text-[64px] mb-4 text-shady-primary">{tabs.find(t => t.id === activeTab)?.icon}</span>
                    <h2 className="text-xl font-black uppercase tracking-[0.3em]">{activeTab}</h2>
                    <p className="text-[10px] font-mono mt-2">Section development in progress...</p>
                </div>
            )}
          </div>
        </main>
      </div>

      <footer className="h-10 border-t border-border bg-sidebar px-6 flex items-center justify-between shrink-0">
         <div className="flex items-center gap-4 text-[9px] text-muted-foreground uppercase font-mono tracking-widest">
            <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-shady-primary shadow-[0_0_8px_rgba(var(--shady-primary),0.5)] transition-colors" />
                System Status
            </span>
            <span className="w-[1px] h-3 bg-border" />
            <span>Mem: 4.2GB / 16GB</span>
         </div>
         <div className="flex items-center gap-2 text-shady-primary/80 transition-colors">
            <span className="material-symbols-outlined text-sm font-bold">cloud_done</span>
            <span className="text-[9px] font-bold uppercase tracking-tighter">Real-time Sync Active</span>
         </div>
      </footer>
    </WindowFrame>
  );
}
