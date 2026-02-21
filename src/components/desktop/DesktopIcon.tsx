"use client";

interface DesktopIconProps {
  id: string;
  icon: string;
  label: string;
  onClick?: () => void;
}

export default function DesktopIcon({
  id,
  icon,
  label,
  onClick,
}: DesktopIconProps) {
  return (
    <div
      className="group flex flex-col items-center gap-2 cursor-pointer w-full"
      onClick={onClick}
    >
      <div className="w-16 h-16 rounded-2xl bg-muted/40 backdrop-blur-md border border-border flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/50 transition-all duration-300 shadow-xl shadow-black/10 group-active:scale-90">
        <span className="material-symbols-outlined text-4xl text-muted-foreground group-hover:text-shady-primary group-hover:scale-110 transition-transform duration-300">
          {icon}
        </span>
      </div>
      <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest group-hover:text-foreground transition-colors text-center drop-shadow-sm">
        {label}
      </span>
    </div>
  );
}
