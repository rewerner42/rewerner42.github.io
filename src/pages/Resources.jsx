import { useState } from 'react';
import { Phone } from '../components/Contact.jsx';
import { Arrow, ArrowLink, Button, H2, Lead, Link, Plus, Section, T, usePhone, useSite } from '../components/ui.jsx';
import { resources } from '../content/resources.js';
import { pick } from '../i18n.js';

const LONGEST = 180; // minutes, the end of the scale
const share = (minutes) => `${((minutes / LONGEST) * 100).toFixed(3)}%`;

function Tip({ tip, className }) {
  return (
    <div className={className}>
      <h2 className="tip-title">
        <T>{tip.title}</T>
      </h2>
      <Lead>{tip.text}</Lead>
      <div className="actions">
        <Button href={tip.href}>{tip.button}</Button>
      </div>
      <p className="muted note"><T>{tip.by}</T></p>
    </div>
  );
}

function TimePicker({ t, current, choose }) {
  const time = t.times[current];
  return (
    <section className="time-hero tone-dark">
      <div className="wrap">
        <h1 className="h1 big"><T>{t.heading}</T></h1>
        <div className="time-intro">
          <Lead>{t.lead}</Lead>
          <a className="emergency-link" href="#hilfe">
            {t.emergencyLink}
          </a>
        </div>
        <div className="time-axis" role="group" aria-label={t.heading}>
          <span className="time-ruler" aria-hidden="true" />
          <span className="time-bar" aria-hidden="true" style={{ width: share(time.minutes) }} />
          {t.times.map((entry, i) => (
            <button
              key={entry.clock}
              type="button"
              className="time-mark"
              style={{ '--x': share(entry.minutes) }}
              aria-pressed={i === current}
              onClick={() => choose(i)}
            >
              <span className="mark-time">{entry.clock}</span> <span className="mark-name">{entry.name}</span>
            </button>
          ))}
        </div>
        <div className="time-answer">
          <div className="digits time-digits" aria-hidden="true">
            {time.clock}
          </div>
          <div aria-live="polite">
            {time.phoneTip ? (
              <>
                <Tip tip={time.tip} className="wide-only" />
                <Tip tip={time.phoneTip} className="phone-only" />
              </>
            ) : (
              <Tip tip={time.tip} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function DomainCheck({ t }) {
  const { c, links } = useSite();
  return (
    <Section tone="light" id="domain">
      <div className="columns">
        <div>
          <H2>{t.heading}</H2>
          <Lead>{t.text}</Lead>
          <div className="actions">
            <Button href={links.scan}>{c.checkDomain}</Button>
          </div>
          <p className="muted note"><T>{t.by}</T></p>
        </div>
        <div>
          <ul className="rows">
            {t.checks.map((check) => (
              <li key={check.title}>
                <h3>
                  <T>{check.title}</T>
                </h3>
                <div>
                  <p><T>{check.text}</T></p>
                  {check.grades && (
                    <div className="grades" role="img" aria-label={check.grades}>
                      {['A+', 'A', 'B', 'C', 'D', 'F'].map((grade) => (
                        <span key={grade}>{grade}</span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="muted note"><T>{t.note}</T></p>
        </div>
      </div>
    </Section>
  );
}

/** The arrow follows the last word, also when the title takes two lines. */
function ItemTitle({ title }) {
  const words = title.split(' ');
  const last = words.pop();
  return (
    <>
      {words.length > 0 && <span className="item-title">{words.join(' ')} </span>}
      <span className="nowrap">
        <span className="item-title">{last}</span>
        <Arrow className="arrow arrow-inline" />
      </span>
    </>
  );
}

function Group({ clock, name, width, items, summary, open = true, toggle }) {
  const label = (
    <>
      <span className="group-clock">{clock}</span>
      <span className="group-name">{name}</span>
    </>
  );
  return (
    <div className={`group ${open ? 'open' : ''} ${summary ? 'folds' : ''}`}>
      <span className="group-scale" aria-hidden="true">
        <span style={width ? { width } : undefined} />
      </span>
      <h3 className="group-heading">
        {toggle ? (
          <button type="button" aria-expanded={open} onClick={toggle}>
            {label}
            <Plus />
          </button>
        ) : (
          <span className="group-label">
            {label}
            {summary && <Plus />}
          </span>
        )}
      </h3>
      <ul className="group-items">
        {items.map((entry) => (
          <li key={entry.href}>
            <div>
              <h4>
                <Link href={entry.href}>
                  <ItemTitle title={entry.title} />
                </Link>
              </h4>
              <p>
                <T>{entry.text}</T>
              </p>
            </div>
            <p><T>{entry.by}</T></p>
            <p className="muted"><T>{entry.note}</T></p>
          </li>
        ))}
      </ul>
      {summary && (
        <p className="group-summary muted">
          <T>{summary}</T>
        </p>
      )}
    </div>
  );
}

function FullList({ t, open, setOpen }) {
  const phone = usePhone();
  return (
    <Section id="liste">
      <H2>{t.list.heading}</H2>
      <div className="group-columns muted" aria-hidden="true">
        {t.list.columns.map((column) => (
          <span key={column}>{column}</span>
        ))}
      </div>
      {t.times.map((time, i) => (
        <Group
          key={time.clock}
          clock={time.clock}
          name={time.name}
          width={share(time.minutes)}
          items={time.items}
          summary={time.summary}
          open={open[i]}
          toggle={phone ? () => setOpen(open.map((value, k) => (k === i ? !value : value))) : undefined}
        />
      ))}
    </Section>
  );
}

function Emergency({ t }) {
  const { c } = useSite();
  return (
    <Section tone="red" id="hilfe">
      <div className="columns">
        <div>
          <H2>{t.heading}</H2>
          <Lead className="bold">{t.text}</Lead>
          <p className="team">
            {t.team}{' '}
            <span className="nowrap">
              <Phone />,
            </span>{' '}
            {c.atNight}.
          </p>
        </div>
        <ul className="help">
          {t.items.map((entry) => (
            <li key={entry.href}>
              <h3>
                <ArrowLink href={entry.href}>{entry.title}</ArrowLink>
              </h3>
              <p><T>{entry.text}</T></p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Games({ t }) {
  return (
    <Section id="spiele">
      <H2>{t.heading}</H2>
      <Lead>{t.text}</Lead>
      <ul className="games">
        {t.list.map((game) => (
          <li key={game.name}>
            <Link href={game.href} newTab>
              <img src={game.image} alt={game.alt} width="560" height="560" loading="lazy" />
              <h3><T>{game.name}</T></h3>
              <p><T>{game.text}</T></p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Booking({ t }) {
  const { c, links } = useSite();
  return (
    <Section tone="panel" id="termin">
      <div className="columns">
        <H2>{t.heading}</H2>
        <div>
          <Lead className="flush">{t.text}</Lead>
          <div className="actions">
            <Button href={links.book}>{c.book}</Button>
          </div>
          <p className="muted note"><T>{c.bookNote}</T></p>
          <p className="spaced-small">
            {t.call} <Phone />
          </p>
        </div>
      </div>
    </Section>
  );
}

export default function Resources() {
  const { lang } = useSite();
  const t = pick(resources, lang);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(t.times.map((_, i) => i === 0));
  const choose = (i) => {
    setCurrent(i);
    setOpen(t.times.map((_, k) => k === i));
  };
  return (
    <>
      <TimePicker t={t} current={current} choose={choose} />
      <DomainCheck t={t.domain} />
      <FullList t={t} open={open} setOpen={setOpen} />
      <Section tone="panel" id="live" className="live-section">
        <H2>{t.live.heading}</H2>
        <Lead>{t.live.text}</Lead>
        <Group clock={t.live.clock} name={t.live.name} items={t.live.items} />
        <p className="muted disclaimer">
          <T>{t.live.note}</T>
        </p>
      </Section>
      <Emergency t={t.emergency} />
      <Games t={t.games} />
      <Booking t={t.booking} />
    </>
  );
}
