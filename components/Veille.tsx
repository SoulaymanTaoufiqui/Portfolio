"use client";

import { useMemo, useState } from "react";
import type { Article, Topic } from "@/lib/feeds";

const TOPICS: ("Tout" | Topic)[] = ["Tout", "Sécurité", "Réseaux", "Systèmes", "IA & LLM"];
const STEP = 9;

const day = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: "Europe/Paris" });
const stamp = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });

export default function Veille({ articles, updatedAt }: { articles: Article[]; updatedAt: string }) {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("Tout");
  const [shown, setShown] = useState(STEP);

  const counts = useMemo(() => {
    const c: Record<string, number> = { Tout: articles.length };
    articles.forEach((a) => (c[a.topic] = (c[a.topic] ?? 0) + 1));
    return c;
  }, [articles]);

  const list = articles.filter((a) => topic === "Tout" || a.topic === topic);
  const sources = [...new Set(articles.map((a) => a.source))];

  return (
    <section className="veille wrap" id="veille" aria-labelledby="veille-t">
      <div className="veille-side">
        <h2 id="veille-t" className="h2">Veille</h2>
        <p className="veille-desc">
          Les dernières publications des sources officielles que je suis en réseaux, systèmes, cybersécurité et IA. La liste se met à jour toute seule
          plusieurs fois par jour.
        </p>
        <p className="veille-stamp">
          <i aria-hidden /> Actualisée le {stamp.format(new Date(updatedAt))}
        </p>
        <div className="chips chips-col" role="tablist" aria-label="Filtrer par domaine">
          {TOPICS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={topic === t}
              className="chip"
              disabled={!counts[t]}
              onClick={() => {
                setTopic(t);
                setShown(STEP);
              }}
            >
              {t}
              <span className="chip-n">{counts[t] ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="veille-main">
        {list.length === 0 ? (
          <p className="veille-empty">
            Les sources ne répondent pas pour l&apos;instant. La liste se recharge automatiquement dans les prochaines heures.
          </p>
        ) : (
          <ol className="vlist">
            {list.slice(0, shown).map((a) => (
              <li key={a.id}>
                <a className="vitem" href={a.url} target="_blank" rel="noopener noreferrer">
                  <span className="vitem-meta">
                    <span className="vitem-src">{a.source}</span>
                    <span className="vitem-topic">{a.topic}</span>
                    <time dateTime={a.date}>{day.format(new Date(a.date))}</time>
                  </span>
                  <span className="vitem-title">{a.title}</span>
                  {a.excerpt && <span className="vitem-ex">{a.excerpt}</span>}
                </a>
              </li>
            ))}
          </ol>
        )}
        {shown < list.length && (
          <button className="btn btn-ghost vmore" onClick={() => setShown((s) => s + STEP)}>
            Afficher {Math.min(STEP, list.length - shown)} articles de plus
          </button>
        )}
        {sources.length > 0 && <p className="veille-src">Sources suivies : {sources.join(", ")}.</p>}
      </div>
    </section>
  );
}
