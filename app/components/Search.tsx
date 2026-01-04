"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

interface DocItem {
  slug: string;
  title: string;
}

export default function Search({ docs }: { docs: DocItem[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    return docs.filter((doc) =>
      doc.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, docs]);

  return (
    <div className="mb-5">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search docs..."
        className="w-full px-3 py-2 border rounded"
      />

      {query !== "" && (
        <div className="mt-2 p-2 border rounded bg-white">
          {results.length === 0 && <div>No results 🔍</div>}

          {results.map((doc) => (
            <Link
              key={doc.slug}
              href={`/docs/${doc.slug}`}
              className="block text-blue-600"
            >
              {doc.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
