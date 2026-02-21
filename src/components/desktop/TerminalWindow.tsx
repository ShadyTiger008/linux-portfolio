"use client";

import React, { useRef, useEffect } from "react";
import useTerminal from "@/hooks/useTerminal";
import { useOS } from "@/context/OSContext";
import WindowFrame from "./WindowFrame";

export default function TerminalWindow() {
  const { windows, focusedWindow } = useOS();
  const { input, history, currentPath, handleInputChange, handleKeyDown, terminalRef } = useTerminal();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (windows.terminal.isFocused && !windows.terminal.isMinimized) {
      inputRef.current?.focus();
    }
  }, [windows.terminal.isFocused, windows.terminal.isMinimized]);

  return (
    <WindowFrame
      id="terminal"
      title="Terminal — ShadyOS"
      icon="terminal"
      className="max-w-[800px] h-[500px]"
    >
      <div className="flex h-full font-terminal text-sm">
        {/* Sidebar */}
        <aside className="w-48 bg-sidebar border-r border-border p-4 hidden md:flex flex-col gap-6 shrink-0">
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-3">Session</p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-shady-primary">
                <span className="material-symbols-outlined text-sm">person</span>
                <span className="text-xs">dev_user</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span className="text-xs">Uptime: 2h</span>
              </div>
            </div>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-3">Target</p>
            <div className="p-2 rounded bg-muted/50 border border-border">
               <span className="text-[10px] text-shady-primary font-bold">
                 {windows.terminal.id === focusedWindow ? "TERMINAL" : "NONE"}
               </span>
            </div>
          </div>
        </aside>

        {/* Main Terminal Area */}
        <main 
          className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-black/20"
          onClick={() => inputRef.current?.focus()}
          ref={terminalRef}
        >
          <div className="mb-4 text-muted-foreground opacity-50 text-[10px]">
            ShadyOS Kernel v5.15.0-x64-shady (build 2026.02.21)
            <br />
            Type 'help' for available commands.
          </div>
          
          {history.map((line, i) => (
            <div key={i} className="mb-1 leading-relaxed break-all">
               {line.type === 'input' ? (
                 <div className="flex gap-2">
                   <span className="text-shady-primary">➜</span>
                   <span className="text-blue-400 font-bold">~/{currentPath.join("/")}</span>
                   <span className="text-slate-300">{line.content}</span>
                 </div>
               ) : (
                 <div className="text-slate-300 whitespace-pre-wrap">{line.content}</div>
               )}
            </div>
          ))}

          {/* Natural Flow Input Line */}
          <div className="flex gap-2 items-center relative min-h-[1.5rem]">
            <span className="text-shady-primary shrink-0">➜</span>
            <span className="text-blue-400 font-bold shrink-0">~/{currentPath.join("/")}</span>
            <div className="relative flex-1 flex items-center min-w-0">
              {/* This span mirrors the input text to push the cursor naturally */}
              <span className="text-slate-300 whitespace-pre opacity-100 break-all min-h-[1.5rem] flex items-center">
                {input}
                <span className="w-2 h-4 bg-shady-primary inline-block ml-0.5 cursor-blink shrink-0 align-middle"></span>
              </span>
              
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                className="absolute inset-0 w-full bg-transparent border-none outline-none text-transparent caret-transparent font-terminal p-0 m-0 z-10"
                autoFocus
                spellCheck={false}
                autoComplete="off"
              />
            </div>
          </div>
        </main>
      </div>
    </WindowFrame>
  );
}
