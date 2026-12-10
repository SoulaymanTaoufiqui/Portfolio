import type { Perso as P } from "@/lib/content";

export default function Perso({ items }: { items: P[] }) {
  return (
    <section className="perso wrap" id="perso" aria-labelledby="perso-t">
      <div className="sec-head">
        <div>
          <h2 id="perso-t" className="h2">Projets perso</h2>
          <p className="sec-sub">Ce que je construis en dehors de l&apos;alternance, de l&apos;idée jusqu&apos;à la mise en ligne.</p>
        </div>
      </div>
      <div className="pgrid">
        {items.map((p) => (
          <article key={p.slug} className={`pcard pcard-${p.slug}`}>
            <header>
              <h3 className="pcard-name">{p.name}</h3>
              <p className="pcard-tag">{p.tagline}</p>
            </header>
            <div className="pcard-body">
              <h4>Ce que j&apos;ai développé</h4>
              <ul>
                {p.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <a className="pcard-link" href={p.url} target="_blank" rel="noopener noreferrer">
              <span>Visiter {p.host}</span>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" fill="none" /></svg>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
