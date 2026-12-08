"use client";

import { useEffect, useState } from "react";
import Button from "@/components/common/Button";
import { RESEARCH_STORAGE_KEY } from "@/store/StoreProvider";

const statusLabel = {
  "in-progress": "In Progress",
  completed: "Completed",
};

export default function ReviewDocument({ id }) {
  const [item, setItem] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const items = JSON.parse(localStorage.getItem(RESEARCH_STORAGE_KEY) || "[]");
      setItem(items.find((i) => i.id === id) ?? null);
    } catch {
      setItem(null);
    }
    setLoaded(true);
  }, [id]);

  if (!loaded) return null;

  return (
    <div className="mx-auto max-w-3xl p-8">
      <div className="mb-6 flex items-center justify-between no-print">
        <span className="text-sm text-secondary">Research document</span>
        <Button onClick={() => window.print()}>Print / Save PDF</Button>
      </div>

      <article className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold text-primary">
          {item?.title ?? id}
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          {item?.status && (
            <span className="rounded-md bg-secondary/20 px-2 py-1 text-xs font-medium text-primary">
              {statusLabel[item.status] ?? item.status}
            </span>
          )}
          {(item?.tags ?? []).map((tag, i) => (
            <span
              key={`${tag}-${i}`}
              className="rounded-md border border-secondary/40 px-2 py-1 text-xs text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        {item?.body ? (
          <div
            className="ProseMirror"
            dangerouslySetInnerHTML={{ __html: item.body }}
          />
        ) : (
          <p className="text-secondary">This research has no content yet.</p>
        )}
      </article>
    </div>
  );
}
