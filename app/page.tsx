import { getVeille } from "@/lib/feeds";
import { profile, realisations, perso, stack, path } from "@/lib/content";
import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import E5 from "@/components/E5";
import Perso from "@/components/Perso";
import Veille from "@/components/Veille";
import Stack from "@/components/Stack";
import Parcours from "@/components/Parcours";
import CV from "@/components/CV";
import Contact from "@/components/Contact";

// La veille est régénérée une fois par semaine.
export const revalidate = 604800;

export default async function Page() {
  const veille = await getVeille();

  return (
    <Shell items={realisations}>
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
      <E5 items={realisations} />
      <Perso items={perso} />
      <Veille articles={veille.articles} updatedAt={veille.updatedAt} />
      <Stack stack={stack} items={realisations} />
      <Parcours steps={path} />
      <CV />
      <Contact />
    </Shell>
  );
}
