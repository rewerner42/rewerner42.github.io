import { Lead, Section, T, useSite } from '../components/ui.jsx';
import { imprint, privacy } from '../content/legal.js';
import { pick } from '../i18n.js';

/** Legal notice and privacy share one plain layout. */
export default function Legal() {
  const { lang, page } = useSite();
  const t = pick(page === 'privacy' ? privacy : imprint, lang);
  return (
    <Section className="plain">
      <h1 className="display title title-long">
        <T>{t.heading}</T>
      </h1>
      <Lead>{t.lead}</Lead>
      <div className="legal">
        {t.sections.map((section) => (
          <div key={section.heading} className={section.strong ? 'legal-part framed' : 'legal-part'}>
            <h2>
              <T>{section.heading}</T>
            </h2>
            <div>
              {section.text.map((paragraph) => (
                <p key={paragraph}>
                  <T>{paragraph}</T>
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
