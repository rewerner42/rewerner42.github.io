import { COMPANY } from '../site.js';
import { ArrowLink, Button, H2, Lead, mailto, Section, useSite } from './ui.jsx';

export const Phone = () => (
  <a className="phone" href={COMPANY.phoneHref}>
    {COMPANY.phone}
  </a>
);

/** Closes the home page and the talk page: everything an organiser needs to ask for the talk. */
export default function Contact() {
  const { c, links } = useSite();
  const t = c.contact;
  return (
    <Section tone="grey" id="anfrage">
      <H2>{t.heading}</H2>
      <Lead>{t.text}</Lead>
      <div className="actions">
        <Button href={mailto(COMPANY.mail, t.mailSubject, t.mailBody)}>{t.button}</Button>
        <ArrowLink href={links.book}>{c.book}</ArrowLink>
        <Phone />
      </div>
    </Section>
  );
}
