"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Sidebar() {
  const pathname = usePathname();

  // load theme lazily (no setState inside effect)
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    return (localStorage.getItem("theme") as "light" | "dark") || "light";
  });

  // just sync DOM, no new state
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme(theme === "light" ? "dark" : "light");

  const active = (href: string) => (pathname === href ? "active" : "");

  return (
    <aside className="sidebar">
      <button
        onClick={toggleTheme}
        suppressHydrationWarning
        className="mb-4 border px-2 py-1 rounded"
      >
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>

      <h2>📚 Documentation</h2>
      <p>Next.js SSG + Markdown Docs</p>

      <nav>
        <Link href="/docs/getting-started" className={active("/docs/getting-started")}>
          🚀 Getting Started
        </Link>

        <Link href="/docs/installation" className={active("/docs/installation")}>
          🛠 Installation
        </Link>

        <Link href="/docs/api-reference" className={active("/docs/api-reference")}>
          ⚙ API Reference
        </Link>
      </nav>
    </aside>
  );
}
