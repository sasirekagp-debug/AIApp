"use client";

import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, BookOpen } from "lucide-react";
import { glossaryTerms } from "@/data/glossary";
import SearchBar from "@/components/SearchBar";

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return glossaryTerms.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        t.shortDef.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [query]);

  const grouped = useMemo(() => {
    const map: Record<string, typeof filtered> = {};
    for (const t of filtered) {
      if (!map[t.letter]) map[t.letter] = [];
      map[t.letter].push(t);
    }
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-violet-100 dark:bg-violet-900/30 rounded-lg">
            <BookOpen className="w-5 h-5 text-violet-600 dark:text-violet-400" />
          </div>
          <h1 className="text-3xl font-bold">AI Glossary</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400">
          Definitions for essential AI & ML concepts. Click any term for a deeper explanation.
        </p>
      </div>

      {/* Search */}
      <div className="mb-8">
        <SearchBar value={query} onChange={setQuery} placeholder="Search terms, definitions, or tags…" />
        {query && (
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
          </p>
        )}
      </div>

      {/* Terms */}
      {grouped.length === 0 ? (
        <p className="text-gray-400 text-center py-16">No terms match your search.</p>
      ) : (
        <div className="space-y-10">
          {grouped.map(([letter, terms]) => (
            <div key={letter}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl font-bold text-violet-600 dark:text-violet-400 w-8">{letter}</span>
                <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
              </div>
              <div className="space-y-3">
                {terms.map((term) => {
                  const isOpen = expanded === term.id;
                  return (
                    <div
                      key={term.id}
                      className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden"
                    >
                      <button
                        className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                        onClick={() => setExpanded(isOpen ? null : term.id)}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-gray-900 dark:text-white">{term.term}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
                            {term.shortDef}
                          </div>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {term.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 bg-violet-50 dark:bg-violet-950/20 border-t border-gray-200 dark:border-gray-800">
                          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                            {term.inDepth}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
