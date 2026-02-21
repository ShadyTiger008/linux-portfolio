"use client";

import React from "react";
import { useOS, AppId } from "@/context/OSContext";

interface WindowFrameProps {
  id: AppId;
  title: string;
  icon: string;
  children: React.ReactNode;
  className?: string;
  controlsSide?: "left" | "right";
}

export default function WindowFrame({
  id,
  title,
  icon,
  children,
  className = "",
  controlsSide = "right",
}: WindowFrameProps) {
  const { windows, focusWindow, closeWindow, minimizeWindow, toggleMaximizeWindow } = useOS();
  const state = windows[id];

  if (!state.isOpen || state.isMinimized) return null;

  const controlButtons = (
    <div className={`flex items-center gap-2 ${controlsSide === "left" ? "mr-2" : "ml-2"}`}>
      <div
        className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e] hover:bg-[#ff5f57]/80 cursor-pointer shadow-inner"
        onClick={(e) => {
          e.stopPropagation();
          closeWindow(id);
        }}
        title="Close"
      ></div>
      <div
        className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#d89e24] hover:bg-[#febc2e]/80 cursor-pointer shadow-inner"
        onClick={(e) => {
          e.stopPropagation();
          minimizeWindow(id);
        }}
        title="Minimize"
      ></div>
      <div
        className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29] hover:bg-[#28c840]/80 cursor-pointer shadow-inner"
        onClick={(e) => {
          e.stopPropagation();
          toggleMaximizeWindow(id);
        }}
        title="Maximize"
      ></div>
    </div>
  );

  return (
    <div
      className={`absolute transition-all duration-300 flex flex-col bg-card/95 backdrop-blur-xl rounded-xl border border-border shadow-2xl overflow-hidden group/window ${
        state.isMaximized 
          ? "inset-0 w-full h-full max-w-none rounded-none z-[100]" 
          : `w-full max-w-[900px] h-[70vh] ${className}`
      }`}
      style={{ zIndex: state.isMaximized ? 100 : state.zIndex }}
      onMouseDown={() => focusWindow(id)}
    >
      {/* ── Window Header ── */}
      <header className="flex items-center justify-between h-10 px-4 border-b border-border bg-sidebar select-none shrink-0">
        <div className={`flex items-center gap-3 ${controlsSide === "right" ? "" : "flex-row"}`}>
          {controlsSide === "left" && controlButtons}
          {controlsSide === "left" && <div className="h-4 w-[1px] bg-border mx-1"></div>}
          
          <div className="flex items-center gap-2 text-muted-foreground group-hover/window:text-foreground transition-colors">
            <span className="material-symbols-outlined text-[18px] text-shady-primary">
              {icon}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest font-mono">
              {title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
           {controlsSide === "right" && <div className="h-4 w-[1px] bg-border mx-1"></div>}
           {controlsSide === "right" && controlButtons}
        </div>
      </header>

      {/* ── Window Content ── */}
      <div className="flex-1 overflow-hidden relative">
        {children}
      </div>
    </div>
  );
}
