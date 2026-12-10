"use client";

import { useState } from "react";
import type { Project } from "@/lib/content";
import { useShell } from "./Shell";

const FILTERS: { id: "all" | Project["kind"]; label: string }[] = [
  { id: "all", label: "Tous" },
  { id: "e5", label: "BTS · épreuve E5" },
  { id: "perso", label: "Perso" },
];

export default function Projects({ projects }: { projects: Project[] }) {
  const { openProject } = useShell();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const available = FILTERS.filter((f) => f.id === "all" || projects.some((p) => p.kind === f.id));
  const list = projects.filter((p) => filter === "all" || p.kind === filter);

  return (
    <section className="projects wrap" id="projets" aria-labelledby="projets-t">
      <div className="sec-head">
        <h2 id="projets-t" className="h2">Projets</h2>
        {available.length > 2 && (
          <div className="chips" role="tablist" aria-label="Filtrer les projets">
            {available.map((f) => (
              <button key={f.id} role="tab" aria-selected={filter === f.id} className="chip" onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <ul className="plist">
        {list.map((p) => (
          <li key={p.slug}>
            <button className="prow" onClick={() => openProject(p.slug)} aria-haspopup="dialog">
              <span className="prow-label">{p.label}</span>
              <span className="prow-main">
                <span className="prow-title">{p.title}</span>
                <span className="prow-sum">{p.summary}</span>
              </span>
              <span className="prow-tags">
                {p.stack.slice(0, 3).map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </span>
              <span className="prow-open" aria-hidden>
                <svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 12h14M12 5v14" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
