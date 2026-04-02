"use client";

import { useState, useMemo, useCallback } from "react";
import { ideas, type Category } from "@/data/ideas";
import Header from "./Header";
import Tile from "./Tile";

export default function Grid() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [shuffleKey, setShuffleKey] = useState(0);

  const filtered = useMemo(() => {
    const list =
      filter === "all" ? [...ideas] : ideas.filter((i) => i.category === filter);

    // Deterministic shuffle based on shuffleKey
    if (shuffleKey > 0) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = ((shuffleKey * 31 + i * 17) % (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }

    return list;
  }, [filter, shuffleKey]);

  const handleFilter = useCallback((cat: Category | "all") => {
    setFilter(cat);
    setShuffleKey(0);
  }, []);

  const handleShuffle = useCallback(() => {
    setShuffleKey((k) => k + 1);
  }, []);

  return (
    <>
      <Header active={filter} onFilter={handleFilter} onShuffle={handleShuffle} />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Count */}
        <p className="text-[11px] font-mono text-[var(--text-muted)] tracking-widest mb-6">
          {filtered.length} ideas
        </p>

        {/* Grid */}
        <div
          key={`${filter}-${shuffleKey}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filtered.map((idea, i) => (
            <Tile key={idea.id} idea={idea} index={i} />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-16 mb-8 text-center">
          <p className="text-[11px] font-mono text-[var(--text-muted)] tracking-wider opacity-50">
            built from pocket with claude code
          </p>
        </footer>
      </div>
    </>
  );
}
