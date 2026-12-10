"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/lib/content";

export default function ProjectDrawer({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!project && d.open) d.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="drawer-t"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {project && (
        <article className="drawer-in">
          <header className="drawer-head">
            <span>{project.label}</span>
            <button className="drawer-x" onClick={onClose} aria-label="Fermer">
              <svg viewBox="0 0 24 24" width="20" height="20"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
          </header>

          <h2 id="drawer-t" className="drawer-title">{project.title}</h2>
          <p className="drawer-lead">{project.context}</p>

          <h3 className="drawer-h">{project.kind === "perso" ? "Ce que fait le projet" : "Ce que j’ai fait"}</h3>
          <ol className="drawer-steps">
            {project.missions.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>

          <h3 className="drawer-h">Outils et technologies</h3>
          <ul className="drawer-stack">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          {project.url && (
            <a className="btn btn-lime drawer-dl" href={project.url} target="_blank" rel="noopener noreferrer">
              Voir le site
            </a>
          )}
          {project.file && (
            <a className="btn btn-lime drawer-dl" href={project.file} download>
              Télécharger le compte rendu (.docx)
            </a>
          )}
        </article>
      )}
    </dialog>
  );
}
