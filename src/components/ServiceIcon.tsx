import { Sparkles, ShieldCheck, Anchor, Sun, Smile, Baby, Gem } from "lucide-react";
import type { Service } from "@/data/services";

const map = { sparkles: Sparkles, shield: ShieldCheck, anchor: Anchor, sun: Sun, smile: Smile, baby: Baby, gem: Gem };

export function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden />;
}
