"use client";

import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { trends, type Momentum } from "@/data/trends";

const momentumConfig: Record<Momentum, { label: string; color: string; dot: string }> = {
  emerging: {
    label: "Emerging",
    color: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",
    dot: "bg-amber-400",
  },
  growing: {
    label: "Growing",
    color: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
    dot: "bg-blue-400",
  },
  mainstream: {
    label: "Mainstream",
    color: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800",
    dot: "bg-green-400",
  },
};

const filters: { value: Momentum | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "emerging", label: "Emerging" },
  { value: "growing", label: "Growing" },
  { value: "mainstream", label: "Mainstream" },
];

export default function TrendsPage() {
  const [filter, setFilter] = useState<Momentum | "all">("all");

  const filtered = filter === "all" ? trends : trends.filter((t) => t.momentum === filter);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-rose-100 dark:bg-rose-900/30 rounded-lg">
            <TrendingUp className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          </div>
          <h1 className="text-3xl font-bold">AI Trends</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400">
          From emerging ideas to mainstream adoption — what&apos;s shaping the AI landscape.
        </p>
      </div>

      {/* Momentum legend + filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              filter === value
                ? "bg-rose-600 text-white border-rose-600"
                : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-rose-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Trend cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((trend) => {
          const m = momentumConfig[trend.momentum];
          return (
            <div
              key={trend.id}
              className="border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-bold text-lg text-gray-900 dark:text-white leading-tight">
                  {trend.name}
                </h2>
                <span
                  className={`flex-shrink-0 flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border font-medium ${m.color}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${m.dot}`} />
                  {m.label}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                {trend.description}
              </p>
              <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                  Why it matters
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {trend.whyItMatters}
                </p>
              </div>
              <div className="mt-3 text-xs text-gray-400 dark:text-gray-600">Since {trend.year}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
