"use client";

import { profile } from "@/lib/content";
import { useShell } from "./Shell";

export default function Contact() {
  const { copyEmail } = useShell();
  return (
    <section className="contact wrap" id="contact" aria-labelledby="contact-t">
      <h2 id="contact-t" className="contact-title">
        Une alternance, un projet, une question technique&nbsp;?
      </h2>
      <button className="contact-mail" onClick={copyEmail} aria-label={`Copier l'adresse ${profile.email}`}>
        <span>{profile.email}</span>
        <small>Cliquer pour copier</small>
      </button>
      <ul className="contact-links">
        <li><a href={`mailto:${profile.email}`}>Écrire un email</a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
      </ul>
      <footer className="foot">
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
        <a href="#top">Revenir en haut</a>
      </footer>
    </section>
  );
}
