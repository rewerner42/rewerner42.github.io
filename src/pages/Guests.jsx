import { useState } from 'react';
import { Phone } from '../components/Contact.jsx';
import { ArrowLink, Button, CopyButton, H2, Lead, Link, mailto, Section, T, useSite } from '../components/ui.jsx';
import { guests } from '../content/guests.js';
import { pick } from '../i18n.js';

const TOTAL = 6;

const Check = () => (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
    <path d="M4.5 12.5l5 5 10-11" />
  </svg>
);

function EmergencyStrip({ t }) {
  const { c, links } = useSite();
  return (
    <section className="strip tone-red" aria-label={t.heading}>
      <div className="wrap strip-in">
        <p className="strip-title"><T>{t.heading}</T></p>
        <div>
          <ol>
            {t.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
            <li>
              {t.call}{' '}
              <span className="nowrap">
                <Phone />,
              </span>{' '}
              {c.atNight}
            </li>
          </ol>
          <p className="strip-links">
            <Link href={links.bsiIncident}>{t.bsi}</Link>
            <Link href={links.police}>{t.police}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

const Count = ({ n, className = '' }) => (
  <span className={`digits count ${className}`.trim()}>
    {n}/{TOTAL}
  </span>
);

function Item({ t, entry, number, done, toggle }) {
  return (
    <li className="task">
      <div>
        <h3>
          <button type="button" className="tick" aria-pressed={done} onClick={toggle}>
            <span className="box" aria-hidden="true">
              {done ? <Check /> : number}
            </span>
            <span className="task-title"><T>{entry.title}</T></span>
          </button>
        </h3>
        <div className="task-text">
          {entry.text && (
            <p>
              <T>{entry.text}</T>
            </p>
          )}
          {entry.good && (
            <dl>
              <dt><T>{t.good}</T></dt>
              <dd><T>{entry.good}</T></dd>
              <dt><T>{t.bad}</T></dt>
              <dd><T>{entry.bad}</T></dd>
            </dl>
          )}
          {entry.rule && (
            <>
              <p>
                <T>{t.quote.replace('%', entry.rule)}</T>
              </p>
              <CopyButton label={t.copyRule} text={entry.rule} className="btn small" />
            </>
          )}
          {entry.link && (
            <p>
              <Link className="plain-link" href={entry.link.href}>
                {entry.link.label}
              </Link>
            </p>
          )}
        </div>
      </div>
      <p className="task-why">
        <span className="why-label">{t.why}: </span>
        <T>{entry.why}</T>
      </p>
    </li>
  );
}

function List({ t }) {
  const [done, setDone] = useState(Array(TOTAL).fill(false));
  const n = done.filter(Boolean).length;
  const flip = (i) => setDone(done.map((value, k) => (k === i ? !value : value)));
  let number = 0;
  return (
    <Section tone="light" className="list">
      <div className="list-in">
        <div className="list-side">
          <div className="list-sticky">
            <h1 className="h1 list-title"><T>{t.heading}</T></h1>
            <Lead>{t.lead}</Lead>
            <p className="todo"><T>{t.todo}</T></p>
            <p>
              <a className="plain-link" href="#vortrag">
                {t.missed}
              </a>
            </p>
            <div className="wide-only">
              <Count n={n} />
              <p className="status" role="status">
                <T>{t.status[n]}</T>
              </p>
              <p className="muted"><T>{t.notSaved}</T></p>
            </div>
          </div>
        </div>
        <div className="list-main">
          {t.groups.map((group) => {
            const start = number + 1;
            return (
              <div key={group.heading} className="task-group">
                <div className="task-head">
                  <h2><T>{group.heading}</T></h2>
                  {start === 1 && (
                    <p className="muted wide-only" aria-hidden="true">
                      {t.why}
                    </p>
                  )}
                </div>
                <ol start={start}>
                  {group.items.map((entry) => {
                    const i = number++;
                    return <Item key={entry.title} t={t} entry={entry} number={i + 1} done={done[i]} toggle={() => flip(i)} />;
                  })}
                </ol>
              </div>
            );
          })}
          <div className="phone-only">
            <div className="phone-status">
              <Count n={n} />
              <p><T>{t.status[n]}</T></p>
            </div>
            <p className="muted"><T>{t.notSaved}</T></p>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default function Guests() {
  const { c, lang, links, to } = useSite();
  const t = pick(guests, lang);
  return (
    <>
      <EmergencyStrip t={t.emergency} />
      <List t={t} />
      <Section>
        <div className="columns">
          <div>
            <H2>{t.help.heading}</H2>
            <Lead>{t.help.text}</Lead>
            <p className="strong-note"><T>{t.help.sharp}</T></p>
            <div className="actions">
              <Button href={links.book}>{c.book}</Button>
            </div>
            <p className="muted note"><T>{c.bookNote}</T></p>
            <ArrowLink href={links.company}>{c.company}</ArrowLink>
          </div>
          <div>
            <H2>{t.forward.heading}</H2>
            <Lead>{t.forward.text}</Lead>
            <div className="actions">
              <Button href={mailto('', t.forward.subject, t.forward.body)}>{t.forward.button}</Button>
            </div>
          </div>
        </div>
      </Section>
      <Section tone="panel" id="vortrag">
        <H2>{t.recap.heading}</H2>
        <Lead>{t.recap.text}</Lead>
        <ul className="thirds">
          {t.recap.demos.map((demo) => (
            <li key={demo.title}>
              <h3>
                <T>{demo.title}</T>
              </h3>
              <p><T>{demo.text}</T></p>
            </li>
          ))}
        </ul>
        <ArrowLink href={to('talk')}>{c.moreTalk}</ArrowLink>
      </Section>
      <Section>
        <div className="columns">
          <H2>{t.next.heading}</H2>
          <div>
            <Lead className="flush">{t.next.text}</Lead>
            <div className="actions">
              <Button href={links.scan}>{c.checkDomain}</Button>
              <ArrowLink href={to('resources')}>{c.allResources}</ArrowLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
