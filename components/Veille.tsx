import type { Article, Topic } from "@/lib/feeds";
import { SOURCES } from "@/lib/feeds";

const TOPICS: Topic[] = ["Sécurité", "Réseaux", "Systèmes", "IA & LLM"];
const day = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: "Europe/Paris" });
const stamp = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", timeZone: "Europe/Paris" });

export default function Veille({ articles, updatedAt }: { articles: Article[]; updatedAt: string }) {
  const sources = [...new Set(SOURCES.map((s) => s.name))];
  return (
    <section className="veille wrap" id="veille" aria-labelledby="veille-t">
      <div className="sec-head">
        <div>
          <h2 id="veille-t" className="h2">Veille</h2>
          <p className="sec-sub">
            Chaque semaine, une sélection de deux publications par domaine, tirées uniquement de sources officielles.
          </p>
        </div>
        <p className="veille-stamp">
          <i aria-hidden /> Semaine du {stamp.format(new Date(updatedAt))}
        </p>
      </div>

      {articles.length === 0 ? (
        <p className="veille-empty">Les sources ne répondent pas pour l&apos;instant. La sélection sera mise à jour à la prochaine actualisation.</p>
      ) : (
        <div className="vgrid">
          {TOPICS.map((t) => (
            <div key={t} className="vcol">
              <h3>{t}</h3>
              <ol>
                {articles
                  .filter((a) => a.topic === t)
                  .map((a) => (
                    <li key={a.id}>
                      <a className="vitem" href={a.url} target="_blank" rel="noopener noreferrer">
                        <span className="vitem-meta">
                          <span>{a.source}</span>
                          <time dateTime={a.date}>{day.format(new Date(a.date))}</time>
                        </span>
                        <span className="vitem-title">{a.title}</span>
                        {a.excerpt && <span className="vitem-ex">{a.excerpt}</span>}
                      </a>
                    </li>
                  ))}
              </ol>
            </div>
          ))}
        </div>
      )}
      <p className="veille-src">Sources suivies : {sources.join(", ")}.</p>
    </section>
  );
}
