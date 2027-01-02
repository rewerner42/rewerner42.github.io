import { useState } from 'react';
import Emergency from '../components/Emergency.jsx';
import { ArrowLink, Button, CopyButton, H2, Lead, Link, mailto, PageTop, Section, T, useSite } from '../components/ui.jsx';
import { guests } from '../content/guests.js';
import { pick } from '../i18n.js';

/** A box to tick. The list at the top and the explanations further down share the same six. */
function Tick({ done, toggle, children }) {
  return (
    <button type="button" className="tick" aria-pressed={done} onClick={toggle}>
      <span className="box" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path d="M4 12.5l5.5 5.5L20.5 6.5" />
        </svg>
      </span>
      <span>{children}</span>
    </button>
  );
}

function Top({ t, done, flip }) {
  const { c } = useSite();
  const points = t.groups.flatMap((group) => group.items);
  const list = (
    <>
      <h2>{t.todo}</h2>
      <ol className="aside-list">
        {points.map((point, i) => (
          <li key={point.title}>
            <Tick done={done[i]} toggle={() => flip(i)}>
              <T>{point.title}</T>
            </Tick>
          </li>
        ))}
      </ol>
      <p className="tick-status" role="status">
        <T>{t.status[done.filter(Boolean).length]}</T>
      </p>
      <p className="muted small">
        <T>{t.notSaved}</T>
      </p>
    </>
  );
  return (
    <PageTop title={t.heading} lead={t.lead} aside={list}>
      <div className="actions">
        <Button href={mailto('', t.forward.subject, t.forward.body)}>{t.forwardButton}</Button>
        <ArrowLink href="#vortrag">{t.recapLink}</ArrowLink>
      </div>
      <a className="first-aid" href="#hilfe">
        {c.firstAid}
      </a>
    </PageTop>
  );
}

function Point({ t, entry, number, done, toggle }) {
  return (
    <li>
      <h4>
        <Tick done={done} toggle={toggle}>
          {number}. <T>{entry.heading ?? entry.title}</T>
        </Tick>
      </h4>
      <div className="point-text">
        {entry.text && (
          <p>
            <T>{entry.text}</T>
          </p>
        )}
        {entry.good && (
          <dl>
            <dt>{t.good}</dt>
            <dd>
              <T>{entry.good}</T>
            </dd>
            <dt>{t.bad}</dt>
            <dd>
              <T>{entry.bad}</T>
            </dd>
          </dl>
        )}
        {entry.rule && (
          <>
            <p>
              <T>{t.quote.replace('%', entry.rule)}</T>
            </p>
            <CopyButton label={t.copyRule} text={entry.rule} className="btn btn-small" />
          </>
        )}
        {entry.link && (
          <p>
            <Link className="plain-link" href={entry.link.href}>
              <T>{entry.link.label}</T>
            </Link>
          </p>
        )}
      </div>
      <p className="point-why">
        <strong>{t.why}: </strong>
        <T>{entry.why}</T>
      </p>
    </li>
  );
}

function Points({ t, done, flip }) {
  let number = 0;
  return (
    <Section id="punkte">
      <H2>{t.details}</H2>
      {t.groups.map((group) => (
        <div key={group.heading} className="points">
          <h3 className="display">
            <T>{group.heading}</T>
          </h3>
          <ol start={number + 1}>
            {group.items.map((entry) => {
              const i = number++;
              return <Point key={entry.title} t={t} entry={entry} number={i + 1} done={done[i]} toggle={() => flip(i)} />;
            })}
          </ol>
        </div>
      ))}
    </Section>
  );
}

function HelpAndForward({ t }) {
  const { c, links } = useSite();
  return (
    <Section tone="grey" id="weiterleiten">
      <div className="columns">
        <div>
          <H2>{t.forward.heading}</H2>
          <Lead>{t.forward.text}</Lead>
          <div className="actions">
            <Button href={mailto('', t.forward.subject, t.forward.body)}>{t.forward.button}</Button>
          </div>
        </div>
        <div>
          <H2>{t.help.heading}</H2>
          <Lead>{t.help.text}</Lead>
          <p className="strong-note">
            <T>{t.help.sharp}</T>
          </p>
          <div className="actions">
            <Button href={links.book}>{c.book}</Button>
            <ArrowLink href={links.company}>{c.company}</ArrowLink>
          </div>
          <p className="muted note">
            <T>{c.bookNote}</T>
          </p>
        </div>
      </div>
    </Section>
  );
}

function Recap({ t }) {
  const { c, to } = useSite();
  return (
    <Section id="vortrag">
      <H2>{t.heading}</H2>
      <Lead>{t.text}</Lead>
      <ul className="thirds">
        {t.demos.map((demo) => (
          <li key={demo.title}>
            <h3 className="display">
              <T>{demo.title}</T>
            </h3>
            <p>
              <T>{demo.text}</T>
            </p>
          </li>
        ))}
      </ul>
      <div className="actions">
        <ArrowLink href={to('talk')}>{c.moreTalk}</ArrowLink>
      </div>
    </Section>
  );
}

export default function Guests() {
  const { c, lang, links, to } = useSite();
  const t = pick(guests, lang);
  const [done, setDone] = useState(Array(6).fill(false));
  const flip = (i) => setDone(done.map((value, k) => (k === i ? !value : value)));
  return (
    <>
      <Top t={t} done={done} flip={flip} />
      <Points t={t} done={done} flip={flip} />
      <Emergency>
        <p className="help-links">
          <Link href={links.bsiIncident}>{t.bsi}</Link>
          <Link href={links.police}>{t.police}</Link>
        </p>
      </Emergency>
      <Recap t={t.recap} />
      <HelpAndForward t={t} />
      <Section>
        <H2>{t.next.heading}</H2>
        <Lead>{t.next.text}</Lead>
        <div className="actions">
          <Button href={links.scan}>{c.checkNow}</Button>
          <ArrowLink href={to('resources')}>{c.allTests}</ArrowLink>
        </div>
      </Section>
    </>
  );
}
