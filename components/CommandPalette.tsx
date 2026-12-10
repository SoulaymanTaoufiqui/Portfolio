"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Realisation } from "@/lib/content";
import { profile, perso, cv } from "@/lib/content";
import { useShell } from "./Shell";

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function CommandPalette({ open, onClose, realisations }: { open: boolean; onClose: () => void; realisations: Realisation[] }) {
  const { openRealisation, copyEmail } = useShell();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const items = useMemo<Item[]>(
    () => [
      { id: "s-e5", group: "Sections", label: "Épreuve E5", run: go("e5") },
      { id: "s-perso", group: "Sections", label: "Projets perso", run: go("perso") },
      { id: "s-veille", group: "Sections", label: "Veille technologique", run: go("veille") },
      { id: "s-cv", group: "Sections", label: "CV", run: go("cv") },
      { id: "s-parcours", group: "Sections", label: "Parcours", run: go("parcours") },
      { id: "s-contact", group: "Sections", label: "Contact", run: go("contact") },
      ...realisations.map((p) => ({ id: `p-${p.slug}`, group: "Épreuve E5", label: p.title, hint: `n° ${p.n}`, run: () => openRealisation(p.slug) })),
      ...perso.map((p) => ({ id: `w-${p.slug}`, group: "Projets perso", label: `Visiter ${p.name}`, hint: p.host, run: () => window.open(p.url, "_blank", "noopener") })),
      {
        id: "d-cv",
        group: "Documents",
        label: "Télécharger mon CV",
        hint: "PDF",
        run: () => {
          const a = document.createElement("a");
          a.href = cv.file;
          a.download = "";
          a.click();
        },
      },
      { id: "c-mail", group: "Contact", label: "Copier mon adresse email", hint: profile.email, run: copyEmail },
      { id: "c-in", group: "Contact", label: "Ouvrir LinkedIn", run: () => window.open(profile.linkedin, "_blank", "noopener") },
      { id: "c-gh", group: "Contact", label: "Ouvrir GitHub", run: () => window.open(profile.github, "_blank", "noopener") },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [realisations]
  );

  const results = useMemo(() => {
    const n = norm(q.trim());
    return n ? items.filter((i) => norm(`${i.label} ${i.group} ${i.hint ?? ""}`).includes(n)) : items;
  }, [q, items]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      setQ("");
      setIdx(0);
      d.showModal();
      requestAnimationFrame(() => input.current?.focus());
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => setIdx(0), [q]);

  const run = (it?: Item) => {
    if (!it) return;
    onClose();
    setTimeout(it.run, 60);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[idx]);
    }
  };

  let lastGroup = "";

  return (
    <dialog ref={dialog} className="palette" aria-label="Recherche rapide" onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()}>
      <div className="palette-in" onKeyDown={onKey}>
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Chercher une section, un projet, un lien…"
          aria-label="Rechercher"
          aria-controls="palette-list"
          aria-activedescendant={results[idx]?.id}
        />
        <ul id="palette-list" role="listbox">
          {results.length === 0 && <li className="palette-empty">Rien ne correspond à « {q} ». Essayez « projet » ou « veille ».</li>}
          {results.map((it, i) => {
            const head = it.group !== lastGroup ? it.group : null;
            lastGroup = it.group;
            return (
              <li key={it.id} role="presentation">
                {head && <span className="palette-group">{head}</span>}
                <div
                  id={it.id}
                  role="option"
                  aria-selected={i === idx}
                  className="palette-item"
                  onMouseMove={() => setIdx(i)}
                  onClick={() => run(it)}
                >
                  <span>{it.label}</span>
                  {it.hint && <small>{it.hint}</small>}
                </div>
              </li>
            );
          })}
        </ul>
        <footer className="palette-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> naviguer</span>
          <span><kbd>Entrée</kbd> ouvrir</span>
          <span><kbd>Échap</kbd> fermer</span>
        </footer>
      </div>
    </dialog>
  );
}
