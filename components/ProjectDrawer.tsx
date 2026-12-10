"use client";

import { useEffect, useRef } from "react";
import { COMPETENCES, type Realisation } from "@/lib/content";

export default function RealisationDrawer({ item, onClose }: { item: Realisation | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!item && d.open) d.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  return (
    <dialog ref={ref} className="drawer" aria-labelledby="drawer-t" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {item && (
        <article className="drawer-in">
          <header className="drawer-head">
            <span>
              Réalisation {String(item.n).padStart(2, "0")}, {item.where === "Maxi Market" ? "en entreprise chez Maxi Market" : "en formation"}
            </span>
            <button className="drawer-x" onClick={onClose} aria-label="Fermer">
              <svg viewBox="0 0 24 24" width="20" height="20"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
          </header>

          <h2 id="drawer-t" className="drawer-title">{item.title}</h2>
          <p className="drawer-lead">{item.context}</p>

          <h3 className="drawer-h">Ce que j’ai fait</h3>
          <ol className="drawer-steps">
            {item.missions.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>

          <h3 className="drawer-h">Compétences du bloc 1</h3>
          <ul className="drawer-comp">
            {item.competences.map((c) => (
              <li key={c}>{COMPETENCES[c]}</li>
            ))}
          </ul>

          <h3 className="drawer-h">Outils et technologies</h3>
          <ul className="drawer-stack">
            {item.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          {item.file ? (
            <a className="btn btn-accent drawer-dl" href={item.file} download>
              Télécharger le compte rendu
            </a>
          ) : (
            <p className="drawer-note">
              {item.status === "à réaliser" ? "Cette réalisation est planifiée." : "Le compte rendu est en cours de rédaction."}
            </p>
          )}
        </article>
      )}
    </dialog>
  );
}
