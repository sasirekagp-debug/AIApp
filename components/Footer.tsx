import Link from "next/link";
import { Brain } from "lucide-react";

const links = [
  { href: "/glossary", label: "Glossary" },
  { href: "/tools", label: "Tools" },
  { href: "/new-tools", label: "New Tools" },
  { href: "/news", label: "News" },
  { href: "/trends", label: "Trends" },
  { href: "/careers", label: "Careers" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-2 text-gray-900 dark:text-white font-semibold">
            <Brain className="w-5 h-5 text-violet-600" />
            AI Encyclopedia
          </div>
          <nav className="flex flex-wrap gap-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-6 text-xs text-gray-400 dark:text-gray-600">
          © {new Date().getFullYear()} AI Encyclopedia. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
