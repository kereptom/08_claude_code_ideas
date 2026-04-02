"use client";

import { categories, type Category } from "@/data/ideas";

interface HeaderProps {
  active: Category | "all";
  onFilter: (cat: Category | "all") => void;
  onShuffle: () => void;
}

export default function Header({ active, onFilter, onShuffle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-[var(--bg)]/80 border-b border-[var(--border)] px-6 py-6">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="flex items-baseline justify-between mb-5">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-[var(--text-heading)]">
              Pocket Dev
            </h1>
            <p className="text-[13px] text-[var(--text-muted)] mt-1 font-mono tracking-wide">
              from pocket to production
            </p>
          </div>
          <button
            onClick={onShuffle}
            className="text-[12px] font-mono tracking-wider text-[var(--accent)] border border-[var(--border)] rounded-full px-4 py-1.5 hover:bg-[var(--accent-dim)] transition-colors"
          >
            shuffle ↻
          </button>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => onFilter(cat.key)}
              className={`text-[12px] font-medium tracking-wide rounded-full px-3.5 py-1.5 transition-all duration-200 ${
                active === cat.key
                  ? "bg-[var(--accent)] text-[var(--bg)] shadow-sm"
                  : "text-[var(--text-muted)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
