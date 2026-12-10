"use client";

import { useState } from "react";
import type { Realisation } from "@/lib/content";
import { useShell } from "./Shell";

export default function Stack({ stack, items }: { stack: { domain: string; tools: string[] }[]; items: Realisation[] }) {
  const { openRealisation } = useShell();
  const [focus, setFocus] = useState<string | null>(null);
  const usedIn = (tool: string) => items.filter((p) => p.stack.includes(tool));
  const focusProjects = focus ? usedIn(focus) : [];

  return (
    <section className="stack wrap" id="stack" aria-labelledby="stack-t">
      <div className="sec-head">
        <h2 id="stack-t" className="h2">Stack</h2>
        <p className="stack-hint" aria-live="polite">
          {focus
            ? focusProjects.length
              ? <>Utilisé dans {focusProjects.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 && (i === focusProjects.length - 1 ? " et " : ", ")}
                    <button className="link" onClick={() => openRealisation(p.slug)}>{p.title.toLowerCase()}</button>
                  </span>
                ))}.</>
              : <>Pratiqué en formation et sur mes projets perso.</>
            : "Survolez un outil pour voir dans quelle réalisation je l'ai utilisé."}
        </p>
      </div>
      <div className="stack-grid">
        {stack.map((g) => (
          <div key={g.domain} className="stack-col">
            <h3>{g.domain}</h3>
            <ul>
              {g.tools.map((t) => {
                const n = usedIn(t).length;
                return (
                  <li key={t}>
                    <button
                      className={`tool${focus === t ? " is-on" : ""}`}
                      onMouseEnter={() => setFocus(t)}
                      onFocus={() => setFocus(t)}
                      onClick={() => (n ? openRealisation(usedIn(t)[0].slug) : setFocus(t))}
                    >
                      {t}
                      {n > 0 && <sup>{n}</sup>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
