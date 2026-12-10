import { getVeille } from "@/lib/feeds";
import { profile, projects, stack, path } from "@/lib/content";
import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Veille from "@/components/Veille";
import Stack from "@/components/Stack";
import Parcours from "@/components/Parcours";
import Contact from "@/components/Contact";

// La veille est régénérée au plus toutes les 6 heures.
export const revalidate = 21600;

export default async function Page() {
  const veille = await getVeille();

  return (
    <Shell projects={projects}>
      <Hero />
      <section className="about wrap" id="profil" aria-labelledby="profil-t">
        <h2 id="profil-t" className="h2">Profil</h2>
        <div className="about-body">
          {profile.about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <dl className="about-facts">
          <div><dt>Basé à</dt><dd>{profile.location}</dd></div>
          <div><dt>Formation</dt><dd>BTS SIO SISR, 2025–2027</dd></div>
          {profile.languages.map((l) => (
            <div key={l.name}><dt>{l.name}</dt><dd>{l.level}</dd></div>
          ))}
        </dl>
      </section>
      <Projects projects={projects} />
      <Veille articles={veille.articles} updatedAt={veille.updatedAt} />
      <Stack stack={stack} projects={projects} />
      <Parcours steps={path} />
      <Contact />
    </Shell>
  );
}
