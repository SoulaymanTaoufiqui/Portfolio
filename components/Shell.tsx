"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Realisation } from "@/lib/content";
import { profile } from "@/lib/content";
import RealisationDrawer from "./ProjectDrawer";
import CommandPalette from "./CommandPalette";
import Signature from "./Signature";

type Ctx = {
  openRealisation: (slug: string) => void;
  openPalette: () => void;
  toast: (msg: string) => void;
  copyEmail: () => void;
};

const ShellCtx = createContext<Ctx | null>(null);
export const useShell = () => {
  const c = useContext(ShellCtx);
  if (!c) throw new Error("useShell hors de <Shell>");
  return c;
};

const NAV = [
  { href: "#e5", label: "Épreuve E5" },
  { href: "#perso", label: "Projets perso" },
  { href: "#veille", label: "Veille" },
  { href: "#cv", label: "CV" },
  { href: "#contact", label: "Contact" },
];

export default function Shell({ items, children }: { items: Realisation[]; children: React.ReactNode }) {
  const [current, setCurrent] = useState<Realisation | null>(null);
  const [palette, setPalette] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [active, setActive] = useState<string>("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toast = useCallback((msg: string) => {
    setMessage(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 2200);
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(profile.email).then(
      () => toast("Adresse copiée"),
      () => (window.location.href = `mailto:${profile.email}`)
    );
  }, [toast]);

  const ctx = useMemo<Ctx>(
    () => ({
      openRealisation: (slug) => setCurrent(items.find((p) => p.slug === slug) ?? null),
      openPalette: () => setPalette(true),
      toast,
      copyEmail,
    }),
    [items, toast, copyEmail]
  );

  // Raccourci clavier global
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Halo du quadrillage qui suit le pointeur
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${e.clientX}px`);
        root.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Section active dans la nav
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => en.isIntersecting && setActive(en.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const [isMac, setIsMac] = useState(false);
  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  return (
    <ShellCtx.Provider value={ctx}>
      <div className="grid-bg" aria-hidden />
      <header className="nav">
        <a href="#top" className="nav-mark" aria-label="Retour en haut">
          <Signature className="nav-sig" />
        </a>
        <nav aria-label="Sections">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} aria-current={active === n.href.slice(1) ? "true" : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button className="nav-k" onClick={() => setPalette(true)} aria-label="Ouvrir la recherche rapide">
          <span className="nav-k-label">Aller à</span>
          <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
          <kbd>K</kbd>
        </button>
      </header>

      <main id="top">{children}</main>

      <RealisationDrawer item={current} onClose={() => setCurrent(null)} />
      <CommandPalette open={palette} onClose={() => setPalette(false)} realisations={items} />

      <div className={`toast${message ? " is-on" : ""}`} role="status" aria-live="polite">
        {message}
      </div>
    </ShellCtx.Provider>
  );
}
