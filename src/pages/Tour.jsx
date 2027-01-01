import ForgedMail from '../components/ForgedMail.jsx';
import TourLine from '../components/TourLine.jsx';
import { ArrowLink, Button, H2, Lead, Section, T, useOver, useSite } from '../components/ui.jsx';
import { talk } from '../content/talk.js';
import { tour } from '../content/tour.js';
import { pick } from '../i18n.js';

function Dates({ t }) {
  const over = useOver(t.over);
  return (
    <Section tone="light" id="termine">
      <H2>{t.dates.heading}</H2>
      <div className="wide-line" aria-hidden="true">
        <TourLine tour={t} />
      </div>
      <div className="columns wide-first dates-and-seat">
        <table className="stops">
          <thead>
            <tr>
              <th scope="col">{t.dates.city}</th>
              <th scope="col">{t.dates.customers}</th>
              <th scope="col">{t.dates.partners}</th>
            </tr>
          </thead>
          <tbody>
            {t.stops.map((stop) => (
              <tr key={stop.day}>
                <th scope="row">{stop.city}</th>
                <td data-label={t.dates.customers}>{stop.customers}</td>
                <td data-label={t.dates.partners}>{stop.partners}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!over && (
          <div>
            <H2 className="smaller">{t.seat.heading}</H2>
            <Lead>{t.seat.text}</Lead>
          </div>
        )}
      </div>
    </Section>
  );
}

export default function Tour() {
  const { c, lang, links, to } = useSite();
  const t = pick(tour, lang);
  const shown = pick(talk, lang).program.parts.filter((part) => part.live);
  return (
    <>
      <section className="talk-hero tour-hero tone-dark">
        <div className="wrap">
          <div className="digits red-digits" aria-hidden="true">
            {t.digits}
          </div>
          <div className="talk-intro">
            <h1 className="h1">
              <T>{t.title}</T>
            </h1>
            <div>
              <Lead className="flush">{t.lead}</Lead>
              <p className="muted note">
                <time dateTime={t.published}>
                  <T>{t.publishedText}</T>
                </time>
              </p>
            </div>
          </div>
        </div>
      </section>
      <Dates t={t} />
      <Section>
        <div className="columns">
          <div>
            <H2>{c.stage.heading}</H2>
            <ForgedMail {...c.stage.example} />
          </div>
          <ol className="rows">
            {shown.map((part) => (
              <li key={part.title}>
                <h3>
                  <T>{part.title}</T>
                </h3>
                <p><T>{part.see}</T></p>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <Section tone="panel">
        <div className="columns">
          <H2 className="smaller">{t.audience.heading}</H2>
          <div>
            <Lead className="flush">{t.audience.text}</Lead>
            <Lead>{t.audience.source}</Lead>
          </div>
        </div>
      </Section>
      <Section>
        <div className="columns">
          <div>
            <H2>{c.nav.guests}</H2>
            <Lead>{c.contact.guests}</Lead>
            <div className="actions">
              <ArrowLink href={to('guests')}>{c.contact.guestsLink}</ArrowLink>
            </div>
          </div>
          <div>
            <H2>{t.own.heading}</H2>
            <Lead>{t.own.text}</Lead>
            <div className="actions">
              <Button href={to('talk')}>{c.moreTalk}</Button>
              <ArrowLink href={links.book}>{c.book}</ArrowLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
