"use client";

import { useState, useMemo } from "react";
import { ExternalLink, Sparkles } from "lucide-react";
import { newTools } from "@/data/new-tools";
import SearchBar from "@/components/SearchBar";

const allTags = Array.from(new Set(newTools.flatMap((t) => t.tags))).sort();

export default function NewToolsPage() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return newTools.filter((t) => {
      const matchesTag = !activeTag || t.tags.includes(activeTag);
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.whatItDoes.toLowerCase().includes(q) ||
        t.whyNotable.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.includes(q));
      return matchesTag && matchesQuery;
    });
  }, [query, activeTag]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
            <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <h1 className="text-3xl font-bold">New &amp; Emerging AI Tools</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400">
          Spotlight on newer and lesser-known tools making waves in 2024–2025.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Search tools or descriptions…" />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              !activeTag
                ? "bg-amber-500 text-white border-amber-500"
                : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400"
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                activeTag === tag
                  ? "bg-amber-500 text-white border-amber-500"
                  : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-amber-400"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      {filtered.length === 0 ? (
        <p className="text-gray-400 text-center py-16">No tools match your search.</p>
      ) : (
        <div className="space-y-5">
          {filtered.map((tool) => (
            <div
              key={tool.id}
              className="border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1 flex-wrap">
                    <h2 className="font-bold text-xl text-gray-900 dark:text-white">{tool.name}</h2>
                    <span className="text-xs text-gray-500 dark:text-gray-500">by {tool.maker}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500">
                      {tool.launchedYear}
                    </span>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">What it does</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{tool.whatItDoes}</p>
                  </div>

                  <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg border-l-2 border-amber-400">
                    <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">Why it&apos;s notable</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{tool.whyNotable}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {tool.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 flex items-center gap-1.5 text-sm text-violet-600 dark:text-violet-400 hover:underline font-medium"
                >
                  Visit <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
