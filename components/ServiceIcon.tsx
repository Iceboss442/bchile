import { Scissors, Ruler, Sparkles, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";

const icons: Record<string, ComponentType<LucideProps>> = {
  Scissors,
  Ruler,
  Sparkles,
};

export default function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Sparkles;
  return <Icon className={className} strokeWidth={1.5} />;
}
