import ForgedMail from '../components/ForgedMail.jsx';
import { ArrowLink, Button, H2, Lead, PageTop, Section, T, useOver, useSite } from '../components/ui.jsx';
import { tour } from '../content/tour.js';
import { pick } from '../i18n.js';

function Dates({ t }) {
  return (
    <>
      <h2>{t.dates.heading}</h2>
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
              <td>
                <T>{stop.customers}</T>
              </td>
              <td>
                <T>{stop.partners}</T>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/** The post about the tour. Once the last stop is over, nobody is asked to get a seat any more. */
export default function Tour() {
  const { c, lang, links, to } = useSite();
  const t = pick(tour, lang);
  const over = useOver(t.over);
  return (
    <>
      <PageTop title={t.title} long lead={t.lead} aside={<Dates t={t} />}>
        <p className="muted small published">
          <time dateTime={t.published}>
            <T>{t.publishedText}</T>
          </time>
        </p>
        {!over && (
          <div className="actions">
            <Button href="#platz">{t.seat.heading}</Button>
          </div>
        )}
      </PageTop>

      {!over && (
        <Section id="platz">
          <H2>{t.seat.heading}</H2>
          <Lead>{t.seat.text}</Lead>
        </Section>
      )}

      <Section tone={over ? 'light' : 'grey'}>
        <div className="columns">
          <div>
            <H2>{t.stage.heading}</H2>
            <ForgedMail t={t.stage.mail} />
          </div>
          <ol className="rows">
            {t.stage.parts.map((part) => (
              <li key={part.title}>
                <h3>
                  <T>{part.title}</T>
                </h3>
                <p>
                  <T>{part.text}</T>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone={over ? 'grey' : 'light'}>
        <H2>{t.audience.heading}</H2>
        <Lead>{t.audience.text}</Lead>
        <Lead>{t.audience.source}</Lead>
      </Section>

      <Section tone={over ? 'light' : 'grey'}>
        <div className="columns">
          <div>
            <H2>{t.guests.heading}</H2>
            <Lead>{t.guests.text}</Lead>
            <div className="actions">
              <ArrowLink href={to('guests')}>{c.toChecklist}</ArrowLink>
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
