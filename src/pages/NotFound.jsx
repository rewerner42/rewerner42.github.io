import { ArrowLink, Section, useSite } from '../components/ui.jsx';
import { PATHS } from '../site.js';

/** GitHub Pages shows this for every address that does not exist, so it speaks both languages. */
export default function NotFound() {
  const { c } = useSite();
  return (
    <Section className="not-found">
      <div className="digits" aria-hidden="true">
        4:04
      </div>
      <h1 className="h1 big">Diese Seite gibt es nicht</h1>
      <p className="lead">Vielleicht hat sich die Adresse geändert. Hier geht es weiter:</p>
      <div className="actions links-only">
        <ArrowLink href={PATHS.home.de}>Startseite</ArrowLink>
        <ArrowLink href={PATHS.talk.de}>{c.nav.talk}</ArrowLink>
        <ArrowLink href={PATHS.resources.de}>{c.nav.resources}</ArrowLink>
      </div>
      <div lang="en">
        <p className="lead">This page does not exist. Perhaps the address has changed.</p>
        <div className="actions links-only">
          <ArrowLink href={PATHS.home.en}>Home</ArrowLink>
          <ArrowLink href={PATHS.talk.en}>Talk</ArrowLink>
          <ArrowLink href={PATHS.resources.en}>Resources</ArrowLink>
        </div>
      </div>
    </Section>
  );
}
