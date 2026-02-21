"use client";

import React, { useState, useMemo } from "react";
import { useOS, VFSNode, AppId } from "@/context/OSContext";
import WindowFrame from "./WindowFrame";

export default function FileExplorer() {
  const { vfs, windows, openWindow } = useOS();
  const [path, setPath] = useState<string[]>(["projects", "shadyOS"]);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [history, setHistory] = useState<string[][]>([["projects", "shadyOS"]]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const currentFolder = useMemo(() => {
    let current: any = vfs;
    for (const segment of path) {
      if (current[segment] && current[segment].children) {
        current = current[segment].children;
      } else {
        return {};
      }
    }
    return current;
  }, [vfs, path]);

  const sortedItems = useMemo(() => {
    return Object.values(currentFolder).sort((a: any, b: any) => {
      if (a.type === b.type) return a.name.localeCompare(b.name);
      return a.type === "directory" ? -1 : 1;
    }) as VFSNode[];
  }, [currentFolder]);

  const handleNavigate = (name: string) => {
    const node = currentFolder[name];
    if (node && node.type === "directory") {
      const newPath = [...path, name];
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newPath);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      setPath(newPath);
      setSelectedName(null);
    } else if (node && node.type === "file" && node.name.endsWith(".app")) {
      const appId = node.name.replace(".app", "").toLowerCase();
      if (appId === "terminal" || appId === "settings" || appId === "explorer") {
        openWindow(appId as AppId);
      }
    }
  };

  const setExplicitPath = (newPath: string[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newPath);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setPath(newPath);
    setSelectedName(null);
  };

  const handleGoBack = () => {
    if (historyIndex > 0) {
      const newIdx = historyIndex - 1;
      setHistoryIndex(newIdx);
      setPath(history[newIdx]);
      setSelectedName(null);
    }
  };

  const handleGoForward = () => {
    if (historyIndex < history.length - 1) {
      const newIdx = historyIndex + 1;
      setHistoryIndex(newIdx);
      setPath(history[newIdx]);
      setSelectedName(null);
    }
  };

  const sidebarItems = [
    { id: "home", label: "Home", icon: "home", path: ["home"] },
    { id: "documents", label: "Documents", icon: "description", path: ["documents"] },
    { id: "projects", label: "Projects", icon: "folder_open", path: ["projects"] },
    { id: "system", label: "System", icon: "dns", path: ["system"] },
    { id: "trash", label: "Trash", icon: "delete", path: ["trash"] },
  ];

  const activeSidebarId = sidebarItems.find(item => 
    path.length > 0 && path[0] === item.path[0]
  )?.id;

  return (
    <WindowFrame
      id="explorer"
      title="File Explorer"
      icon="folder"
      className="max-w-[1100px] h-[80vh]"
    >
      <div className="flex h-full overflow-hidden">
        {/* ── Sidebar ── */}
        <aside className="w-64 bg-sidebar flex flex-col justify-between border-r border-border py-4 hidden sm:flex shrink-0">
          <div className="px-3 flex flex-col gap-1">
            <div className="mb-4 px-3">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest font-mono">
                Places
              </span>
            </div>
            {sidebarItems.map((item) => {
              const active = activeSidebarId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setExplicitPath(item.path)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all group w-full text-left ${
                    active
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] transition-colors ${
                      active
                        ? "fill-1 font-bold"
                        : item.id === "trash"
                        ? "group-hover:text-red-400"
                        : "group-hover:text-primary"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="px-6 py-4 mt-auto">
            <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-2 font-mono uppercase">
              <span>Local Disk (C:)</span>
              <span>72%</span>
            </div>
            <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden shadow-inner">
              <div
                className="bg-shady-primary h-full rounded-full transition-all duration-1000"
                style={{ 
                  width: "72%", 
                  boxShadow: "0 0 8px var(--shady-primary-alpha)" 
                }}
              ></div>
            </div>
          </div>
        </aside>

        {/* ── Main Area ── */}
        <main className="flex-1 flex flex-col bg-card/30 min-w-0 font-display">
          <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-card/40 shrink-0">
            <div className="flex items-center gap-2 text-sm overflow-hidden whitespace-nowrap">
              <button
                className="p-1 hover:bg-accent rounded text-muted-foreground transition-colors disabled:opacity-20"
                onClick={handleGoBack}
                disabled={historyIndex === 0}
                title="Back"
              >
                <span className="material-symbols-outlined text-[18px]">
                  arrow_back
                </span>
              </button>
              <button 
                className="p-1 hover:bg-accent rounded text-muted-foreground transition-colors disabled:opacity-20"
                onClick={handleGoForward}
                disabled={historyIndex === history.length - 1}
                title="Forward"
              >
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
              <div className="flex items-center gap-1.5 text-muted-foreground font-mono text-[10px]">
                <span
                  className="hover:text-shady-primary cursor-pointer transition-colors"
                  onClick={() => setExplicitPath([])}
                >
                  root
                </span>
                {path.map((segment, i) => (
                  <React.Fragment key={i}>
                    <span className="material-symbols-outlined text-[14px] text-muted/30">
                      chevron_right
                    </span>
                    <span
                      className={`cursor-pointer transition-colors ${
                        i === path.length - 1
                          ? "text-foreground font-bold bg-muted px-2 py-0.5 rounded border border-border mt-[-1px]"
                          : "hover:text-shady-primary"
                      }`}
                      onClick={() => setExplicitPath(path.slice(0, i + 1))}
                    >
                      {segment}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="flex items-center bg-muted/30 border border-border rounded-lg px-3 py-1.5 w-48 mr-4 hidden md:flex">
              <span className="material-symbols-outlined text-[14px] text-muted-foreground mr-2">search</span>
              <input 
                className="bg-transparent border-none outline-none text-[10px] text-foreground placeholder-muted-foreground/50 w-full font-mono" 
                placeholder="SEARCH..."
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="p-1.5 bg-accent text-primary rounded-lg border border-border shadow-inner">
                <span className="material-symbols-outlined text-[18px]">grid_view</span>
              </button>
              <button className="p-1.5 hover:bg-accent text-muted-foreground rounded-lg transition-colors">
                <span className="material-symbols-outlined text-[18px]">list</span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {sortedItems.map((item) => {
                const isSelected = selectedName === item.name;
                const isApp = item.name.endsWith(".app");
                return (
                  <div
                    key={item.name}
                    className={`group flex flex-col gap-3 p-4 rounded-xl border transition-all duration-200 cursor-pointer relative ${
                      isSelected
                        ? "bg-primary/5 border-primary/30 shadow-[0_0_15px_rgba(6,249,156,0.05)]"
                        : "border-transparent hover:bg-accent hover:border-border"
                    }`}
                    onClick={() => setSelectedName(item.name)}
                    onDoubleClick={() => handleNavigate(item.name)}
                  >
                    <div className="aspect-square w-full bg-muted/40 rounded-xl flex items-center justify-center mb-1 group-hover:scale-[1.05] transition-transform relative overflow-hidden shadow-sm border border-border/20">
                      {isApp && (
                         <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent z-0" />
                      )}
                      <span
                        className={`material-symbols-outlined relative z-10 transition-colors duration-300 ${
                          item.type === "directory" ? "text-[48px]" : "text-[42px]"
                        } ${
                          isSelected
                            ? "text-primary"
                            : item.color
                            ? item.color.replace("text-", "text-[#") + "]" // Fallback color logic if needed
                            : "text-muted-foreground/60 group-hover:text-foreground/80"
                        }`}
                        style={{ color: isSelected ? "" : item.color === "text-yellow-400" ? "#fbbf24" : item.color === "text-blue-400" ? "#60a5fa" : item.color === "text-red-400" ? "#f87171" : item.color === "text-shady-primary" ? "var(--shady-primary)" : "" }}
                      >
                        {item.type === "directory"
                          ? "folder"
                          : isApp
                          ? "rocket_launch"
                          : item.name.endsWith(".pdf")
                          ? "picture_as_pdf"
                          : "description"}
                      </span>
                    </div>
                    <div className="text-center">
                      <p className={`text-[10px] font-bold truncate px-1 transition-colors uppercase tracking-tight ${
                        isSelected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                      }`}>
                        {item.name}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            {sortedItems.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center opacity-10 py-20">
                    <span className="material-symbols-outlined text-[64px] mb-4">folder_off</span>
                    <p className="text-[10px] font-mono tracking-[0.3em] uppercase">EMPTY DIRECTORY</p>
                </div>
            )}
          </div>

          <footer className="h-10 bg-sidebar border-t border-border flex items-center justify-between px-6 text-[9px] text-muted-foreground select-none shrink-0 font-mono uppercase tracking-widest">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px]">info</span>
                {sortedItems.length} items
              </span>
              <span className="w-[1px] h-3 bg-border"></span>
              <span className={selectedName ? "text-shady-primary font-bold" : ""}>
                {selectedName ? `Selected: ${selectedName}` : "No selection"}
              </span>
            </div>
            <div className="flex items-center gap-6">
              <span className="text-shady-primary/80">READ-WRITE</span>
            </div>
          </footer>
        </main>
      </div>
    </WindowFrame>
  );
}
