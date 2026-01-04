"use client";

import { useEffect, useState } from "react";

interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

export default function TOC() {
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeId, setActiveId] = useState("");
  const [isDark, setIsDark] = useState(false);

  // detect dark mode safely
  useEffect(() => {
    if (typeof window === "undefined") return;

    const html = document.documentElement;

    // ✔ React-19 safe async state update
    queueMicrotask(() => {
      setIsDark(html.classList.contains("dark"));
    });

    const observer = new MutationObserver(() => {
      queueMicrotask(() => {
        setIsDark(html.classList.contains("dark"));
      });
    });

    observer.observe(html, { attributes: true });

    return () => observer.disconnect();
  }, []);

  // collect headings
  useEffect(() => {
    if (typeof window === "undefined") return;

    const elements = Array.from(
      document.querySelectorAll("h2, h3")
    ) as HTMLElement[];

    const mapped = elements.map((el) => {
      const text = el.innerText || "heading";

      const id =
        el.id ||
        text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");

      el.id = id;

      return {
        id,
        text,
        level: el.tagName === "H2" ? 2 : 3,
      };
    });

    queueMicrotask(() => setHeadings(mapped));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            queueMicrotask(() =>
              setActiveId(entry.target.id)
            );
          }
        });
      },
      { rootMargin: "0px 0px -70% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  if (!headings.length) return null;

  const normalColor = isDark ? "#cbd5f5" : "#111827";
  const activeColor = isDark ? "#818cf8" : "#4f46e5";

  return (
    <aside style={{ padding: 12, width: 240 }}>
      <h3 style={{ fontWeight: 700, marginBottom: 8 }}>
        On this page
      </h3>

      {headings.map((h) => (
        <a
          key={h.id}
          href={`#${h.id}`}
          style={{
            display: "block",
            marginLeft: h.level === 3 ? 14 : 0,
            padding: "4px 0",
            fontSize: 14,
            textDecoration: "none",
            fontWeight: activeId === h.id ? 700 : 400,
            color: activeId === h.id ? activeColor : normalColor,
          }}
        >
          {h.text}
        </a>
      ))}
    </aside>
  );
}
