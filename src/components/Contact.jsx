import { COMPANY } from '../site.js';
import { ArrowLink, Button, H2, Lead, mailto, Section, T, useSite } from './ui.jsx';

export const Phone = () => (
  <a className="phone" href={COMPANY.phoneHref}>
    {COMPANY.phone}
  </a>
);

function Aside({ heading, children }) {
  return (
    <div className="aside">
      <h3>{heading}</h3>
      {children}
    </div>
  );
}

/** Closes the home page and the talk page: the enquiry on the left, everything else on the right. */
export default function Contact() {
  const { c, links, page, to } = useSite();
  const t = c.contact;
  return (
    <Section tone="panel" id="anfrage">
      <div className="columns">
        <div>
          <H2>{t.heading}</H2>
          <Lead>{t.text}</Lead>
          <div className="actions">
            <Button href={mailto(COMPANY.mail, t.mailSubject, t.mailBody)}>{t.button}</Button>
          </div>
          <p className="muted note">
            <T>{t.note}</T>
          </p>
          <h3 className="h3 spaced"><T>{t.talkFirst}</T></h3>
          <div className="inline-links">
            <ArrowLink href={links.book}>{c.book}</ArrowLink>
            <p>
              {t.orCall} <Phone />
            </p>
          </div>
        </div>
        <div className="asides">
          <Aside heading={t.aboutHeading}>
            <p><T>{t.about}</T></p>
            <ArrowLink href={to('about')}>{t.aboutLink}</ArrowLink>
          </Aside>
          <Aside heading={c.nav.guests}>
            <p><T>{t.guests}</T></p>
            <ArrowLink href={to('guests')}>{t.guestsLink}</ArrowLink>
          </Aside>
          {page === 'home' && (
            <Aside heading={t.helpHeading}>
              <p><T>{t.help}</T></p>
              <ArrowLink href={links.company}>{c.company}</ArrowLink>
            </Aside>
          )}
        </div>
      </div>
    </Section>
  );
}
