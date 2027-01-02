import { ArrowLink, Lead, Section } from '../components/ui.jsx';
import { common } from '../content/common.js';
import { PATHS } from '../site.js';

const text = {
  de: { lead: 'Vielleicht hat sich die Adresse geändert. Hier geht es weiter:', home: 'Startseite' },
  en: { lead: 'This page does not exist. Perhaps the address has changed. These pages do:', home: 'Home' },
};

/** GitHub Pages shows this for every address that does not exist, so it speaks both languages. */
export default function NotFound() {
  return (
    <Section className="plain not-found">
      <h1 className="display title title-long">Diese Seite gibt es nicht</h1>
      {['de', 'en'].map((lang) => (
        <div key={lang} lang={lang}>
          <Lead>{text[lang].lead}</Lead>
          <div className="actions links-only">
            <ArrowLink href={PATHS.home[lang]}>{text[lang].home}</ArrowLink>
            <ArrowLink href={PATHS.talk[lang]}>{common.nav.talk[lang]}</ArrowLink>
            <ArrowLink href={PATHS.resources[lang]}>{common.nav.resources[lang]}</ArrowLink>
          </div>
        </div>
      ))}
    </Section>
  );
}
