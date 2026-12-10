"use client";

import { useState } from "react";
import { COMPETENCES, type Competence, type Realisation } from "@/lib/content";
import { useShell } from "./Shell";

const KEYS = Object.keys(COMPETENCES) as Competence[];
const STATUS: Record<Realisation["status"], string> = {
  disponible: "Compte rendu disponible",
  "en préparation": "Compte rendu en cours",
  "à réaliser": "À venir",
};

export default function E5({ items }: { items: Realisation[] }) {
  const { openRealisation } = useShell();
  const [focus, setFocus] = useState<Competence | null>(null);
  const pro = items.filter((r) => r.where === "Maxi Market").length;

  return (
    <section className="e5 wrap" id="e5" aria-labelledby="e5-t">
      <div className="sec-head">
        <div>
          <h2 id="e5-t" className="h2">Épreuve E5</h2>
          <p className="sec-sub">
            BTS SIO option SISR, support et mise à disposition de services informatiques. {pro} réalisations chez Maxi Market et{" "}
            {items.length - pro} en formation.
          </p>
        </div>
      </div>

      <div className="comp-bar" role="group" aria-label="Filtrer par compétence du bloc 1">
        <span className="comp-bar-label">Compétences du bloc 1</span>
        <div className="chips">
          {KEYS.map((k, i) => (
            <button
              key={k}
              className="chip"
              aria-pressed={focus === k}
              onClick={() => setFocus(focus === k ? null : k)}
            >
              <span className="chip-n">{i + 1}</span>
              {COMPETENCES[k]}
            </button>
          ))}
        </div>
      </div>

      <ol className="rlist">
        {items.map((r) => {
          const dim = focus && !r.competences.includes(focus);
          return (
            <li key={r.slug} className={dim ? "is-dim" : undefined}>
              <button className="rrow" onClick={() => openRealisation(r.slug)} aria-haspopup="dialog">
                <span className="rrow-n">{String(r.n).padStart(2, "0")}</span>
                <span className="rrow-main">
                  <span className="rrow-title">{r.title}</span>
                  <span className="rrow-sum">{r.summary}</span>
                </span>
                <span className="rrow-comp" aria-label={`Compétences : ${r.competences.map((c) => COMPETENCES[c]).join(", ")}`}>
                  {KEYS.map((k) => (
                    <i key={k} className={r.competences.includes(k) ? (focus === k ? "on hit" : "on") : undefined} />
                  ))}
                </span>
                <span className={`badge badge-${r.status === "disponible" ? "ok" : r.status === "à réaliser" ? "todo" : "wip"}`}>
                  {STATUS[r.status]}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
