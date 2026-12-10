"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/content";
import { useShell } from "./Shell";

const REST = { wdth: 72, wght: 560 };
const PEAK = { wdth: 125, wght: 860 };
const RADIUS = 280;

function Word({ text, offset, register }: { text: string; offset: number; register: (i: number, el: HTMLSpanElement | null) => void }) {
  return (
    <span className="hero-word" aria-hidden>
      {[...text].map((ch, i) => (
        <span key={i} ref={(el) => register(offset + i, el)} className="hero-ch" style={{ ["--i" as string]: offset + i }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

function ParisClock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hero-clock">
      {profile.location}
      <time>{now}</time>
    </span>
  );
}

export default function Hero() {
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const { copyEmail } = useShell();
  const register = (i: number, el: HTMLSpanElement | null) => {
    letters.current[i] = el;
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    let raf = 0;
    let pointer: { x: number; y: number } | null = null;

    const paint = () => {
      raf = 0;
      for (const el of letters.current) {
        if (!el) continue;
        let t = 0;
        if (pointer) {
          const r = el.getBoundingClientRect();
          const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
          t = Math.max(0, 1 - d / RADIUS);
          t = t * t * (3 - 2 * t);
        }
        el.style.fontVariationSettings = `"wdth" ${REST.wdth + (PEAK.wdth - REST.wdth) * t}, "wght" ${REST.wght + (PEAK.wght - REST.wght) * t}`;
      }
    };
    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      pointer = null;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const hero = document.querySelector(".hero");
    hero?.addEventListener("pointermove", onMove as EventListener);
    hero?.addEventListener("pointerleave", onLeave);
    return () => {
      hero?.removeEventListener("pointermove", onMove as EventListener);
      hero?.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero wrap" aria-labelledby="hero-name">
      <div className="hero-top">
        <span className="hero-status">
          <i aria-hidden />
          {profile.status}
        </span>
        <ParisClock />
      </div>

      <h1 id="hero-name" className="hero-name">
        <span className="sr-only">
          {profile.firstName} {profile.lastName}
        </span>
        <Word text={profile.firstName} offset={0} register={register} />
        <Word text={profile.lastName} offset={profile.firstName.length} register={register} />
      </h1>

      <div className="hero-bottom">
        <p className="hero-role">{profile.role}</p>
        <div className="hero-intro">
          <p>{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-lime" href="#projets">
              Voir les projets
            </a>
            <button className="btn btn-ghost" onClick={copyEmail}>
              Copier mon email
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
