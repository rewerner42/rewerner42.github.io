import { useState } from 'react';
import { Phone } from '../components/Contact.jsx';
import Emergency from '../components/Emergency.jsx';
import { ArrowLink, Button, H2, Lead, Link, PageTop, Plus, Section, T, usePhone, useSite, WithArrow } from '../components/ui.jsx';
import { resources } from '../content/resources.js';
import { starters } from '../content/starters.js';
import { pick } from '../i18n.js';

function Top({ t }) {
  const { c, lang, links } = useSite();
  const first = (
    <>
      <h2>{t.startersHeading}</h2>
      <ul className="aside-list">
        {pick(starters, lang).map((test) => (
          <li key={test.href}>
            <Link href={test.href}>
              <T>{test.question}</T>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
  return (
    <PageTop title={t.heading} lead={t.lead} aside={first}>
      <div className="actions">
        <Button href={links.scan}>{t.start}</Button>
        <ArrowLink href="#liste">{c.allTests}</ArrowLink>
      </div>
      <a className="first-aid" href="#hilfe">
        {c.firstAid}
      </a>
    </PageTop>
  );
}

function DomainCheck({ t }) {
  const { c, links } = useSite();
  return (
    <Section id="domain">
      <div className="columns">
        <div>
          <H2>{t.heading}</H2>
          <Lead>{t.text}</Lead>
          <div className="actions">
            <Button href={links.scan}>{c.checkNow}</Button>
          </div>
          <p className="muted note">
            <T>{t.by}</T>
          </p>
        </div>
        <div>
          <ul className="rows">
            {t.checks.map((check) => (
              <li key={check.title}>
                <h3>
                  <T>{check.title}</T>
                </h3>
                <div>
                  <p>
                    <T>{check.text}</T>
                  </p>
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
          <p className="muted note">
            <T>{t.note}</T>
          </p>
        </div>
      </div>
    </Section>
  );
}

function Group({ name, items, summary, open = true, toggle }) {
  return (
    <div className={`group ${open ? 'open' : ''} ${summary ? 'folds' : ''}`}>
      <h3 className="display group-heading">
        {toggle ? (
          <button type="button" aria-expanded={open} onClick={toggle}>
            {name}
            <Plus />
          </button>
        ) : (
          <span className="group-label">
            {name}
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
                  <WithArrow>{entry.title}</WithArrow>
                </Link>
              </h4>
              <p>
                <T>{entry.text}</T>
              </p>
            </div>
            <p>
              <T>{entry.by}</T>
            </p>
            <p className="muted">
              <T>{entry.note}</T>
            </p>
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

/** Everything is open on wide screens. On the phone each group folds, and the first one starts open. */
function FullList({ t }) {
  const { c } = useSite();
  const phone = usePhone();
  const [open, setOpen] = useState(t.groups.map((_, i) => i === 0));
  return (
    <Section tone="grey" id="liste">
      <H2>{c.allTests}</H2>
      <div className="group-columns muted" aria-hidden="true">
        {t.columns.map((column) => (
          <span key={column}>{column}</span>
        ))}
      </div>
      {t.groups.map((group, i) => (
        <Group
          key={group.name}
          name={group.name}
          items={group.items}
          summary={group.summary}
          open={open[i]}
          toggle={phone ? () => setOpen(open.map((value, k) => (k === i ? !value : value))) : undefined}
        />
      ))}
    </Section>
  );
}

function Live({ t }) {
  return (
    <Section id="live">
      <H2>{t.heading}</H2>
      <Lead>{t.text}</Lead>
      <Group name={t.name} items={t.items} />
      <p className="muted disclaimer">
        <T>{t.note}</T>
      </p>
    </Section>
  );
}

function MoreHelp({ t }) {
  return (
    <div className="help">
      <h3>{t.heading}</h3>
      <ul>
        {t.items.map((entry) => (
          <li key={entry.href}>
            <ArrowLink href={entry.href}>{entry.title}</ArrowLink>
            <p>
              <T>{entry.text}</T>
            </p>
          </li>
        ))}
      </ul>
    </div>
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
              <h3>{game.name}</h3>
              <p>
                <T>{game.text}</T>
              </p>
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
    <Section tone="grey" id="termin">
      <H2>{t.heading}</H2>
      <Lead>{t.text}</Lead>
      <div className="actions">
        <Button href={links.book}>{c.book}</Button>
        <p>
          {c.orCall} <Phone />
        </p>
      </div>
      <p className="muted note">
        <T>{c.bookNote}</T>
      </p>
    </Section>
  );
}

export default function Resources() {
  const { lang } = useSite();
  const t = pick(resources, lang);
  return (
    <>
      <Top t={t} />
      <DomainCheck t={t.domain} />
      <FullList t={t.list} />
      <Live t={t.live} />
      <Emergency>
        <MoreHelp t={t.help} />
      </Emergency>
      <Games t={t.games} />
      <Booking t={t.booking} />
    </>
  );
}
