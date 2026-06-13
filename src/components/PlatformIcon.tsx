import { Instagram, Music2, Linkedin, Youtube, Twitter } from "lucide-react";
import type { Platform } from "@/context/BrandsContext";

const map = {
  instagram: Instagram,
  tiktok: Music2,
  linkedin: Linkedin,
  youtube: Youtube,
  x: Twitter,
} as const;

export function PlatformIcon({ p, className = "h-3.5 w-3.5" }: { p: Platform; className?: string }) {
  const Icon = map[p];
  return <Icon className={className} />;
}

export function PlatformList({ platforms, className }: { platforms: Platform[]; className?: string }) {
  return (
    <div className={`flex items-center gap-1 text-muted-foreground ${className ?? ""}`}>
      {platforms.map((p) => <PlatformIcon key={p} p={p} />)}
    </div>
  );
}
