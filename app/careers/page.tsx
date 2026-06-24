"use client";

import { useState } from "react";
import { Briefcase, ChevronDown, ChevronUp, CheckCircle, ArrowRight } from "lucide-react";
import { careerRoles } from "@/data/careers";
import SearchBar from "@/components/SearchBar";

export default function CareersPage() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = careerRoles.filter((r) => {
    const q = query.toLowerCase();
    return (
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.summary.toLowerCase().includes(q) ||
      r.skills.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg">
            <Briefcase className="w-5 h-5 text-teal-600 dark:text-teal-400" />
          </div>
          <h1 className="text-3xl font-bold">AI Career Paths</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400">
          Role descriptions, required skills, and career ladders for every major AI job title.
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <SearchBar value={query} onChange={setQuery} placeholder="Search roles or skills…" />
      </div>

      {/* Role cards */}
      {filtered.length === 0 ? (
        <p className="text-gray-400 text-center py-16">No roles match your search.</p>
      ) : (
        <div className="space-y-4">
          {filtered.map((role) => {
            const isOpen = expanded === role.id;
            return (
              <div
                key={role.id}
                className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-gray-900"
              >
                <button
                  className="w-full text-left p-5 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  onClick={() => setExpanded(isOpen ? null : role.id)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h2 className="font-bold text-gray-900 dark:text-white text-lg mb-1">
                        {role.title}
                      </h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                        {role.summary}
                      </p>
                      {/* Skills preview */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {role.skills.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="text-xs px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300"
                          >
                            {skill}
                          </span>
                        ))}
                        {role.skills.length > 4 && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500">
                            +{role.skills.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex-shrink-0 flex flex-col items-end gap-2">
                      <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
                        {role.salaryRange}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-gray-100 dark:border-gray-800 p-5 space-y-5 bg-gray-50 dark:bg-gray-900/50">
                    {/* All skills */}
                    <div>
                      <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                        Required Skills
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {role.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-sm px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <div>
                      <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                        Responsibilities
                      </h3>
                      <ul className="space-y-1.5">
                        {role.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                            <CheckCircle className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Career path */}
                    <div>
                      <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                        Career Path
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {role.careerPath.split(" → ").map((step, i, arr) => (
                          <span key={step} className="flex items-center gap-1.5">
                            <span className="text-sm text-gray-700 dark:text-gray-300">{step}</span>
                            {i < arr.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
