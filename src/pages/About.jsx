import { Phone } from '../components/Contact.jsx';
import { ArrowLink, H2, Lead, Link, Section, T, useSite } from '../components/ui.jsx';
import { about } from '../content/about.js';
import { pick } from '../i18n.js';

export default function About() {
  const { c, lang, links, to } = useSite();
  const t = pick(about, lang);
  return (
    <>
      <Section className="about">
        <div className="about-in">
          <div>
            <h1 className="h1 big">{c.name}</h1>
            <p className="role"><T>{t.role}</T></p>
            {t.text.map((paragraph) => (
              <Lead key={paragraph}>{paragraph}</Lead>
            ))}
            <div className="actions links-only">
              <ArrowLink href={to('talk')}>{c.moreTalk}</ArrowLink>
              <ArrowLink href={links.company}>{c.company}</ArrowLink>
            </div>
          </div>
          <img src="/werner-francis-reineke.jpg" width="860" height="860" alt={c.portraitAlt} fetchpriority="high" />
        </div>
      </Section>

      <Section tone="light" id="lebenslauf">
        <H2>{t.cv.heading}</H2>
        <div className="columns first-space">
          {t.cv.columns.map((column) => (
            <div key={column.heading}>
              <h3 className="h3"><T>{column.heading}</T></h3>
              <ol className="cv">
                {column.entries.map((entry) => (
                  <li key={entry.title + entry.when}>
                    <span className="muted">{entry.when}</span>
                    <div>
                      <h4><T>{entry.title}</T></h4>
                      <p className="cv-place"><T>{entry.place}</T></p>
                      <p><T>{entry.text}</T></p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      <Section id="interviews">
        <div className="columns narrow-first">
          <div>
            <H2>{t.media.heading}</H2>
            <Lead>{t.media.text}</Lead>
          </div>
          <ul className="media">
            {t.media.list.map((entry) => (
              <li key={entry.href}>
                <span className="muted">{entry.kind}</span>
                <div lang="de">
                  <Link href={entry.href}>
                    <T>{entry.title}</T>
                  </Link>
                  <p className="muted"><T>{entry.by}</T></p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="panel" id="kontakt">
        <H2>{t.profiles.heading}</H2>
        <div className="thirds">
          <div>
            <h3><T>{t.profiles.personal}</T></h3>
            <ArrowLink href={links.linkedin}>{t.profiles.linkedin}</ArrowLink>
          </div>
          <div>
            <h3><T>{t.profiles.company}</T></h3>
            <p className="inline-links">
              {t.profiles.companyLinks.map((entry) => (
                <Link key={entry.href} className="plain-link" href={entry.href}>
                  {entry.label}
                </Link>
              ))}
            </p>
          </div>
          <div>
            <h3><T>{t.profiles.book}</T></h3>
            <ArrowLink href={links.book}>{c.book}</ArrowLink>
            <p>
              {c.contact.orCall} <Phone />
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
