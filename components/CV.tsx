import { cv, path, profile } from "@/lib/content";

export default function CV() {
  const work = path.filter((s) => s.kind === "travail");
  const school = path.filter((s) => s.kind === "école");
  return (
    <section className="cv wrap" id="cv" aria-labelledby="cv-t">
      <div className="sec-head">
        <div>
          <h2 id="cv-t" className="h2">CV</h2>
          <p className="sec-sub">La version complète tient sur une page, prête à imprimer.</p>
        </div>
        <a className="btn btn-accent" href={cv.file} download>
          Télécharger le CV (PDF)
        </a>
      </div>

      <div className="cv-sheet">
        <div className="cv-main">
          <p className="cv-pitch">{cv.pitch}</p>
          <div className="cv-cols">
            <div>
              <h3>Expérience</h3>
              <ul className="cv-list">
                {work.map((s) => (
                  <li key={s.title}>
                    <span>{s.period}</span>
                    <strong>{s.title}</strong>
                    <em>{s.place}</em>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Formation</h3>
              <ul className="cv-list">
                {school.map((s) => (
                  <li key={s.title}>
                    <span>{s.period}</span>
                    <strong>{s.title}</strong>
                    <em>{s.place}</em>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <aside className="cv-side">
          <div className="cv-cert">
            <span>Certification</span>
            <strong>{cv.certification.name}</strong>
            <em>{cv.certification.by}</em>
          </div>
          <div>
            <h3>Compétences</h3>
            <ul className="cv-tags">{cv.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h3>Langues</h3>
            <p>{profile.languages.map((l) => `${l.name} ${l.level}`).join(", ")}</p>
          </div>
          <div>
            <h3>Centres d&apos;intérêt</h3>
            <p>{cv.interests.join(", ")}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
