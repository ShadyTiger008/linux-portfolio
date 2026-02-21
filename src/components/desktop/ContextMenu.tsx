"use client";

import React, { useEffect, useRef } from "react";
import { useOS } from "@/context/OSContext";

interface MenuItem {
  label: string;
  icon: string;
  shortcut?: string;
  action: () => void;
  separator?: false;
}

interface MenuSeparator {
  separator: true;
}

type MenuEntry = MenuItem | MenuSeparator;

export default function ContextMenu() {
  const { contextMenu, closeContextMenu, openWindow, mkdir, touch } = useOS();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on click outside or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeContextMenu();
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeContextMenu();
    };

    if (contextMenu.isOpen) {
      // Delay listener attachment to avoid the triggering right-click from immediately closing
      requestAnimationFrame(() => {
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
      });
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [contextMenu.isOpen, closeContextMenu]);

  // Adjust position to keep menu within viewport
  useEffect(() => {
    if (contextMenu.isOpen && menuRef.current) {
      const rect = menuRef.current.getBoundingClientRect();
      const el = menuRef.current;

      if (rect.right > window.innerWidth) {
        el.style.left = `${contextMenu.x - rect.width}px`;
      }
      if (rect.bottom > window.innerHeight) {
        el.style.top = `${contextMenu.y - rect.height}px`;
      }
    }
  }, [contextMenu.isOpen, contextMenu.x, contextMenu.y]);

  if (!contextMenu.isOpen) return null;

  const desktopMenuItems: MenuEntry[] = [
    {
      label: "Open Terminal here",
      icon: "terminal",
      shortcut: "Ctrl+Alt+T",
      action: () => { openWindow("terminal"); closeContextMenu(); },
    },
    {
      label: "New File...",
      icon: "note_add",
      shortcut: "Ctrl+N",
      action: () => { touch([], "untitled.txt"); closeContextMenu(); },
    },
    {
      label: "New Folder",
      icon: "create_new_folder",
      shortcut: "Ctrl+Shift+N",
      action: () => { mkdir([], "New Folder"); closeContextMenu(); },
    },
    { separator: true },
    {
      label: "Change Wallpaper",
      icon: "wallpaper",
      action: () => { openWindow("settings"); closeContextMenu(); },
    },
    {
      label: "Display Settings",
      icon: "display_settings",
      action: () => { openWindow("settings"); closeContextMenu(); },
    },
  ];

  const items = desktopMenuItems; // Future: switch based on contextMenu.type

  return (
    <div
      ref={menuRef}
      className="fixed z-[200] w-[280px] flex flex-col rounded-lg border border-border bg-card/95 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.4)] py-1.5 animate-in fade-in zoom-in-95 duration-100"
      style={{ left: contextMenu.x, top: contextMenu.y }}
    >
      {items.map((item, i) => {
        if (item.separator) {
          return <div key={`sep-${i}`} className="my-1.5 h-px bg-border mx-1.5" />;
        }

        return (
          <button
            key={item.label}
            onClick={item.action}
            className="group flex w-[calc(100%-8px)] items-center justify-between px-3 py-2 mx-1 mb-0.5 rounded text-left text-sm text-foreground hover:bg-accent border border-transparent hover:border-border/50 transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-muted-foreground group-hover:text-foreground transition-colors" style={{ fontSize: "20px" }}>
                {item.icon}
              </span>
              <span className="text-[13px]">{item.label}</span>
            </div>
            {item.shortcut && (
              <span className="text-[11px] text-muted-foreground font-mono">{item.shortcut}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
