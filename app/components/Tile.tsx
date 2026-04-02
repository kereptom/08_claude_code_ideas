import type { Idea } from "@/data/ideas";

interface TileProps {
  idea: Idea;
  index: number;
}

export default function Tile({ idea, index }: TileProps) {
  return (
    <div
      className="tile-enter group rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 hover:bg-[var(--bg-card-hover)] hover:border-[var(--border-hover)] hover:-translate-y-1 hover:shadow-lg hover:shadow-[rgba(200,169,126,0.06)] transition-all duration-250 cursor-default"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Category icon */}
      <span className="text-sm opacity-70 group-hover:opacity-100 transition-opacity">
        {idea.icon}
      </span>

      {/* Title */}
      <h3 className="mt-2.5 text-[15px] font-semibold leading-snug text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors duration-200">
        {idea.title}
      </h3>

      {/* Description */}
      <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
        {idea.description}
      </p>

      {/* ID badge */}
      <span className="mt-3 inline-block text-[10px] font-mono tracking-widest text-[var(--text-muted)] opacity-40">
        #{String(idea.id).padStart(2, "0")}
      </span>
    </div>
  );
}
