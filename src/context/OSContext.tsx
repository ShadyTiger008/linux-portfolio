"use client";

import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from "react";

export type FileType = "file" | "directory";

export interface VFSNode {
  name: string;
  type: FileType;
  children?: Record<string, VFSNode>;
  content?: string;
  permissions?: string;
  size?: number;
  lastModified?: string;
  color?: string;
  description?: string;
}

const INITIAL_VFS: Record<string, VFSNode> = {
  home: {
    name: "home",
    type: "directory",
    children: {
      "Portfolio.app": { name: "Portfolio.app", type: "file", size: 4096, color: "text-shady-primary" },
      "Terminal.app": { name: "Terminal.app", type: "file", size: 2048, color: "text-blue-400" },
      "Settings.app": { name: "Settings.app", type: "file", size: 1024, color: "text-slate-400" },
    },
  },
  documents: {
    name: "documents",
    type: "directory",
    children: {
      "Resume.pdf": { name: "Resume.pdf", type: "file", size: 15360, color: "text-red-400" },
      "CV_Update.pdf": { name: "CV_Update.pdf", type: "file", size: 12288, color: "text-red-400" },
      "Identity.json": { name: "Identity.json", type: "file", size: 512, color: "text-shady-primary" },
    },
  },
  projects: {
    name: "projects",
    type: "directory",
    children: {
      shadyOS: {
        name: "shadyOS",
        type: "directory",
        children: {
          src: {
            name: "src",
            type: "directory",
            children: {
              components: {
                name: "components",
                type: "directory",
                children: {
                  "Header.tsx": { name: "Header.tsx", type: "file", size: 2048 },
                  "Footer.tsx": { name: "Footer.tsx", type: "file", size: 1024 },
                },
              },
              "main.ts": { name: "main.ts", type: "file", size: 512 },
            },
            description: "Source code of ShadyOS core components",
          },
          "package.json": { name: "package.json", type: "file", size: 2048, color: "text-yellow-400" },
          "README.md": { name: "README.md", type: "file", size: 4096 },
        },
      },
    },
  },
  system: {
    name: "system",
    type: "directory",
    children: {
      "kernel.sys": { name: "kernel.sys", type: "file", size: 65536, color: "text-slate-500" },
      "config.cfg": { name: "config.cfg", type: "file", size: 1024 },
    },
  },
  trash: {
    name: "trash",
    type: "directory",
    children: {},
  },
};

export type AppId = "terminal" | "explorer" | "analytics" | "settings";

export interface WindowState {
  id: AppId;
  isOpen: boolean;
  isFocused: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export type ContextMenuType = "desktop" | "file" | "folder";

export interface ContextMenuState {
  isOpen: boolean;
  x: number;
  y: number;
  type: ContextMenuType;
}

interface OSContextType {
  vfs: Record<string, VFSNode>;
  windows: Record<AppId, WindowState>;
  focusedWindow: AppId | null;
  openWindow: (id: AppId) => void;
  closeWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  toggleMaximizeWindow: (id: AppId) => void;
  mkdir: (path: string[], name: string) => void;
  touch: (path: string[], name: string) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  systemFont: string;
  setSystemFont: (font: string) => void;
  contextMenu: ContextMenuState;
  openContextMenu: (x: number, y: number, type?: ContextMenuType) => void;
  closeContextMenu: () => void;
}

const OSContext = createContext<OSContextType | undefined>(undefined);

export const OSProvider = ({ children }: { children: ReactNode }) => {
  const [vfs, setVfs] = useState(INITIAL_VFS);
  const [windows, setWindows] = useState<Record<AppId, WindowState>>({
    terminal: {
      id: "terminal",
      isOpen: true,
      isFocused: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
    },
    explorer: {
      id: "explorer",
      isOpen: false,
      isFocused: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 0,
    },
    analytics: {
      id: "analytics",
      isOpen: false,
      isFocused: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 0,
    },
    settings: {
      id: "settings",
      isOpen: false,
      isFocused: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 0,
    },
  });
  const [maxZIndex, setMaxZIndex] = useState(10);
  const [focusedWindow, setFocusedWindow] = useState<AppId | null>("terminal");
  const [accentColor, setAccentColor] = useState("#06f99c");
  const [systemFont, setSystemFont] = useState("Inter");
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    isOpen: false, x: 0, y: 0, type: "desktop",
  });

  const openContextMenu = useCallback((x: number, y: number, type: ContextMenuType = "desktop") => {
    setContextMenu({ isOpen: true, x, y, type });
  }, []);

  const closeContextMenu = useCallback(() => {
    setContextMenu((prev) => ({ ...prev, isOpen: false }));
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--shady-primary", accentColor);
    // Dynamic ring color for shadcn components
    document.documentElement.style.setProperty("--ring", accentColor);
    
    // Convert hex to rgba for shadows
    const r = parseInt(accentColor.slice(1, 3), 16);
    const g = parseInt(accentColor.slice(3, 5), 16);
    const b = parseInt(accentColor.slice(5, 7), 16);
    document.documentElement.style.setProperty("--shady-primary-alpha", `rgba(${r}, ${g}, ${b}, 0.3)`);
  }, [accentColor]);

  useEffect(() => {
    const fontStack = systemFont === "Inter" 
      ? "var(--font-geist-sans), sans-serif" 
      : "var(--font-geist-mono), monospace";
    document.documentElement.style.setProperty("--font-sans", fontStack);
  }, [systemFont]);

  const focusWindow = useCallback(
    (id: AppId) => {
      setWindows((prev) => {
        const newZ = maxZIndex + 1;
        setMaxZIndex(newZ);
        setFocusedWindow(id);

        // Reset all isFocused, set target to true and ensure it's not minimized when focused
        const newWindows = { ...prev };
        Object.keys(newWindows).forEach((key) => {
          const k = key as AppId;
          newWindows[k] = {
            ...newWindows[k],
            isFocused: k === id,
            isMinimized: k === id ? false : newWindows[k].isMinimized,
            zIndex: k === id ? newZ : newWindows[k].zIndex,
          };
        });
        return newWindows;
      });
    },
    [maxZIndex]
  );

  const openWindow = useCallback(
    (id: AppId) => {
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], isOpen: true, isMinimized: false },
      }));
      focusWindow(id);
    },
    [focusWindow]
  );

  const closeWindow = useCallback(
    (id: AppId) => {
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], isOpen: false, isMaximized: false, isMinimized: false },
      }));
      if (focusedWindow === id) setFocusedWindow(null);
    },
    [focusedWindow]
  );

  const minimizeWindow = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true, isFocused: false },
    }));
    setFocusedWindow(null);
  }, []);

  const toggleMaximizeWindow = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized, isMinimized: false },
    }));
    focusWindow(id);
  }, [focusWindow]);

  const mkdir = useCallback((path: string[], name: string) => {
    setVfs((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      let current = next;
      for (const segment of path) {
          if (!current[segment]) return prev;
          current = current[segment].children;
      }
      if (current[name]) return prev;
      current[name] = { name, type: "directory", children: {} };
      return next;
    });
  }, []);

  const touch = useCallback((path: string[], name: string) => {
    setVfs((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      let current = next;
      for (const segment of path) {
          if (!current[segment]) return prev;
          current = current[segment].children;
      }
      if (current[name]) return prev;
      current[name] = { name, type: "file", size: 0 };
      return next;
    });
  }, []);

  return (
    <OSContext.Provider
      value={{
        vfs,
        windows,
        focusedWindow,
        openWindow,
        closeWindow,
        focusWindow,
        minimizeWindow,
        toggleMaximizeWindow,
        mkdir,
        touch,
        accentColor,
        setAccentColor,
        systemFont,
        setSystemFont,
        contextMenu,
        openContextMenu,
        closeContextMenu,
      }}
    >
      {children}
    </OSContext.Provider>
  );
};

export const useOS = () => {
  const context = useContext(OSContext);
  if (!context) throw new Error("useOS must be used within OSProvider");
  return context;
};
