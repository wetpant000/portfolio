import { Trophy, Medal, Lightbulb, GitBranch, Lock, type LucideIcon } from "lucide-react";

// Jellykit-style icon chips: a pastel square with an ink outline and an animated line icon.
const ICONS: Record<string, LucideIcon> = { trophy: Trophy, shield: Medal, bulb: Lightbulb, branch: GitBranch, lock: Lock };
const FILL: Record<string, string> = { trophy: "#fadd7c", shield: "#fa9387", bulb: "#8196f5", branch: "#8be4b6", lock: "#e4ddd0" };

/** The icon draws itself in when its card scrolls into view, then keeps a small idle motion (see globals.css). */
export default function MotionBadge({ name, title }: { name: string; title: string }) {
  const Icon = ICONS[name];
  return (
    <span
      role="img"
      aria-label={title}
      className={`motion-badge mb-${name} relative flex h-16 w-16 items-center justify-center rounded-md border-2 border-line shadow-[3px_3px_0_var(--shadow-c)]`}
      style={{ background: FILL[name] }}
    >
      <Icon aria-hidden className="badge-icon h-9 w-9 text-[#111]" strokeWidth={2} />
    </span>
  );
}
