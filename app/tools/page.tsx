"use client";

import { useState, useMemo } from "react";
import { ExternalLink, Wrench } from "lucide-react";
import { aiTools, type ToolCategory } from "@/data/tools";
import SearchBar from "@/components/SearchBar";

const categories: { value: ToolCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "chatbot", label: "Chatbot" },
  { value: "image-gen", label: "Image Gen" },
  { value: "coding", label: "Coding" },
  { value: "search", label: "Search" },
  { value: "video", label: "Video" },
  { value: "audio", label: "Audio" },
  { value: "productivity", label: "Productivity" },
  { value: "agent", label: "Agent" },
];

const categoryColors: Record<ToolCategory, string> = {
  chatbot: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
  "image-gen": "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
  coding: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
  agent: "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300",
  search: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
  video: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
  audio: "bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300",
  productivity: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
};

export default function ToolsPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategory | "all">("all");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return aiTools.filter((t) => {
      const matchesCat = activeCategory === "all" || t.category === activeCategory;
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.maker.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold">AI Tools</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400">
          Major AI products and platforms, with their latest feature updates.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Search tools, makers, or descriptions…" />
        <div className="flex flex-wrap gap-2">
          {categories.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setActiveCategory(value)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                activeCategory === value
                  ? "bg-violet-600 text-white border-violet-600"
                  : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-violet-300 dark:hover:border-violet-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <p className="text-gray-400 text-center py-16">No tools match your filters.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((tool) => (
            <div
              key={tool.id}
              className="flex flex-col border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900 overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Card header */}
              <div className="p-5 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h2 className="font-bold text-gray-900 dark:text-white text-lg">{tool.name}</h2>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">{tool.maker}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${categoryColors[tool.category]}`}>
                    {tool.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{tool.description}</p>
              </div>

              {/* Latest update */}
              <div className="p-5 flex-1 bg-gray-50 dark:bg-gray-900/50">
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1.5">
                  Latest Update
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{tool.latestUpdate}</p>
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-gray-100 dark:border-gray-800">
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-violet-600 dark:text-violet-400 hover:underline font-medium"
                >
                  Visit site <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
