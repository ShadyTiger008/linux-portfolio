"use client";

import TerminalWindow from "@/components/desktop/TerminalWindow";
import FileExplorer from "@/components/desktop/FileExplorer";
import SettingsWindow from "@/components/desktop/SettingsWindow";
import AnalyticsWindow from "@/components/desktop/AnalyticsWindow";
import ContextMenu from "@/components/desktop/ContextMenu";
import DesktopIcon from "@/components/desktop/DesktopIcon";
import Taskbar from "@/components/desktop/Taskbar";
import { useOS } from "@/context/OSContext";

export default function Home() {
  const { openWindow, openContextMenu, closeContextMenu } = useOS();

  const handleDesktopRightClick = (e: React.MouseEvent) => {
    // Only trigger on the desktop area itself, not on windows or taskbar
    const target = e.target as HTMLElement;
    const isDesktopArea = target.closest("[data-desktop-area]") || target.hasAttribute("data-desktop-area");
    if (!isDesktopArea) return;

    e.preventDefault();
    openContextMenu(e.clientX, e.clientY, "desktop");
  };

  const handleDesktopClick = () => {
    closeContextMenu();
  };

  return (
    <div
      className="relative w-full h-screen flex flex-col bg-shady-gradient overflow-hidden"
      onContextMenu={handleDesktopRightClick}
      onClick={handleDesktopClick}
    >
      {/* ── Background Grid ── */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-shady-grid z-0" />

      {/* ── Desktop Content ── */}
      <main className="flex-1 relative z-10 flex p-6" data-desktop-area>
        {/* Left Icons Column */}
        <aside className="flex flex-col gap-6 w-24 items-center pt-4" data-desktop-area>
          <DesktopIcon
            id="terminal"
            icon="terminal"
            label="Terminal"
            onClick={() => openWindow("terminal")}
          />
          <DesktopIcon
            id="explorer"
            icon="folder"
            label="Files"
            onClick={() => openWindow("explorer")}
          />
          <DesktopIcon
            id="analytics"
            icon="bar_chart"
            label="Analytics"
            onClick={() => openWindow("analytics")}
          />
          <DesktopIcon
            id="settings"
            icon="settings"
            label="Settings"
            onClick={() => openWindow("settings")}
          />
        </aside>

        {/* Window Stage */}
        <section className="flex-1 flex items-center justify-center p-8 relative" data-desktop-area>
          <TerminalWindow />
          <FileExplorer />
          <SettingsWindow />
          <AnalyticsWindow />
        </section>
      </main>

      {/* ── Context Menu ── */}
      <ContextMenu />

      {/* ── Taskbar ── */}
      <Taskbar />

      {/* ── Footer / Build Info ── */}
      <div className="fixed bottom-14 right-4 pointer-events-none text-[8px] text-slate-700 font-terminal uppercase tracking-[0.2em] z-50">
        ShadyOS v2.4.0 — Build Nightly
      </div>
    </div>
  );
}
