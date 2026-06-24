"use client";

import { useState } from "react";
import { Newspaper, Calendar, ExternalLink } from "lucide-react";
import { newsItems } from "@/data/news";

const tagColors: Record<string, string> = {
  Policy: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
  Startup: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
  Research: "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300",
  Regulation: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
  Models: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
  Product: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
  Infrastructure: "bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300",
  Safety: "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300",
  Industry: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
  Education: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300",
  Health: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
  "Space & Science": "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
};

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function NewsPage() {
  const [tab, setTab] = useState<"india" | "global">("india");

  const items = newsItems.filter((n) => n.region === tab);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
            <Newspaper className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-3xl font-bold">AI News</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400">
          Curated AI headlines from India and around the world.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-fit">
        {(["india", "global"] as const).map((region) => (
          <button
            key={region}
            onClick={() => setTab(region)}
            className={`px-5 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
              tab === region
                ? "bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            {region === "india" ? "🇮🇳 India" : "🌐 Global"}
          </button>
        ))}
      </div>

      {/* News cards */}
      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900 p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                      tagColors[item.tag] ?? "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {item.tag}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Calendar className="w-3 h-3" />
                    {formatDate(item.date)}
                  </span>
                  <span className="text-xs text-gray-400">· {item.source}</span>
                </div>
                <h2 className="font-semibold text-gray-900 dark:text-white mb-1.5 leading-snug">
                  {item.headline}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.summary}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* API integration note */}
      <div className="mt-10 p-4 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900">
        <p className="text-xs text-gray-400 dark:text-gray-500">
          <span className="font-semibold">Developer note:</span> To replace these placeholder entries
          with live data, wire in a news API in{" "}
          <code className="font-mono bg-gray-100 dark:bg-gray-800 px-1 rounded">data/news.ts</code>.
          See the comment block at the top of that file for exact integration steps.
        </p>
      </div>
    </div>
  );
}
