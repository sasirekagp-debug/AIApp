import Link from "next/link";
import {
  BookOpen,
  Wrench,
  Sparkles,
  Newspaper,
  TrendingUp,
  Briefcase,
  Brain,
  ArrowRight,
} from "lucide-react";

const sections = [
  {
    href: "/glossary",
    icon: BookOpen,
    title: "AI Glossary",
    desc: "Searchable definitions for 30+ essential AI & ML terms — from LLM to RAG.",
    color: "bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400",
    border: "hover:border-violet-300 dark:hover:border-violet-700",
  },
  {
    href: "/tools",
    icon: Wrench,
    title: "AI Tools",
    desc: "Major AI products with latest updates — ChatGPT, Claude, Gemini, Midjourney, and more.",
    color: "bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400",
    border: "hover:border-blue-300 dark:hover:border-blue-700",
  },
  {
    href: "/new-tools",
    icon: Sparkles,
    title: "New & Emerging Tools",
    desc: "Spotlight on newer, lesser-known AI tools making waves in 2024–2025.",
    color: "bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400",
    border: "hover:border-amber-300 dark:hover:border-amber-700",
  },
  {
    href: "/news",
    icon: Newspaper,
    title: "AI News",
    desc: "Latest AI headlines from India and around the world, curated by topic.",
    color: "bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400",
    border: "hover:border-green-300 dark:hover:border-green-700",
  },
  {
    href: "/trends",
    icon: TrendingUp,
    title: "AI Trends",
    desc: "Emerging to mainstream — agentic AI, SLMs, multimodal, on-device AI, and beyond.",
    color: "bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400",
    border: "hover:border-rose-300 dark:hover:border-rose-700",
  },
  {
    href: "/careers",
    icon: Briefcase,
    title: "AI Careers",
    desc: "Role breakdowns, required skills, and career paths for every AI job title.",
    color: "bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400",
    border: "hover:border-teal-300 dark:hover:border-teal-700",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur">
              <Brain className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            AI Encyclopedia
          </h1>
          <p className="text-xl md:text-2xl text-violet-100 mb-2 font-medium">
            Your complete guide to Artificial Intelligence
          </p>
          <p className="text-violet-200 max-w-2xl mx-auto text-base md:text-lg mt-3">
            From core concepts and cutting-edge tools to career paths and the latest trends —
            everything AI, in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link
              href="/glossary"
              className="px-5 py-2.5 bg-white text-violet-700 font-semibold rounded-lg hover:bg-violet-50 transition-colors text-sm"
            >
              Explore Glossary
            </Link>
            <Link
              href="/trends"
              className="px-5 py-2.5 bg-white/10 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors text-sm"
            >
              Latest Trends
            </Link>
          </div>
        </div>
      </section>

      {/* Section cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Explore by topic
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sections.map(({ href, icon: Icon, title, desc, color, border }) => (
            <Link
              key={href}
              href={href}
              className={`group flex flex-col gap-4 p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-all hover:shadow-md ${border}`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
              </div>
              <div className="mt-auto flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 group-hover:gap-2 transition-all">
                Explore <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-gray-50 dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "30+", label: "Glossary Terms" },
            { value: "12", label: "AI Tools Reviewed" },
            { value: "10", label: "Emerging Tools" },
            { value: "10", label: "Career Paths" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-bold text-violet-600 dark:text-violet-400">{value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
