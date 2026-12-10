import type { Step } from "@/lib/content";

export default function Parcours({ steps }: { steps: Step[] }) {
  return (
    <section className="parcours wrap" id="parcours" aria-labelledby="parcours-t">
      <div className="sec-head">
        <h2 id="parcours-t" className="h2">Parcours</h2>
        <p className="legend">
          <span className="dot dot-work" /> Expérience
          <span className="dot dot-school" /> Formation
        </p>
      </div>
      <ol className="tl">
        {steps.map((s) => (
          <li key={s.title} className={`tl-item tl-${s.kind === "travail" ? "work" : "school"}${s.current ? " is-now" : ""}`}>
            <span className="tl-period">{s.period}</span>
            <span className="tl-node" aria-hidden />
            <div className="tl-body">
              <h3>{s.title}</h3>
              <p>{s.place}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
