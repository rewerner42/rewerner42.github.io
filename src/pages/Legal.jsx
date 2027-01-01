import { Section, T, useSite } from '../components/ui.jsx';
import { imprint, privacy } from '../content/legal.js';
import { pick } from '../i18n.js';

/** Legal notice and privacy share one plain layout. */
export default function Legal() {
  const { lang, page } = useSite();
  const t = pick(page === 'privacy' ? privacy : imprint, lang);
  return (
    <Section tone="light" className="legal">
      <h1 className="h1 big"><T>{t.heading}</T></h1>
      <p className="lead"><T>{t.lead}</T></p>
      {t.sections.map((section) => (
        <div key={section.heading} className={section.strong ? 'legal-part framed' : 'legal-part'}>
          <h2><T>{section.heading}</T></h2>
          <div>
            {section.text.map((paragraph) => (
              <p key={paragraph}>
                <T>{paragraph}</T>
              </p>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
