import { useState } from 'react';
import small from '../assets/werner-560.webp';
import large from '../assets/werner-860.webp';
import AboutMe from '../components/AboutMe.jsx';
import Contact from '../components/Contact.jsx';
import Emergency from '../components/Emergency.jsx';
import TourLine from '../components/TourLine.jsx';
import { ArrowLink, Button, H2, Lead, Section, T, useOver, useSite } from '../components/ui.jsx';
import { home } from '../content/home.js';
import { starters } from '../content/starters.js';
import { tour } from '../content/tour.js';
import { pick } from '../i18n.js';

/** Two lines around the photo: the first is mine, the second, on the red band, belongs to the audience. */
function Hero({ t }) {
  const { c, to } = useSite();
  return (
    <section className="hero">
      <div className="hero-band" aria-hidden="true" />
      <div className="wrap hero-in">
        <h1 className="display">
          <span className="hero-first">
            <span>{t.first[0]}</span> <span>{t.first[1]}</span>
          </span>{' '}
          <span className="hero-second">{t.second}</span>
        </h1>
        <div className="hero-photo">
          <img
            src={large}
            srcSet={`${small} 560w, ${large} 860w`}
            sizes="(max-width: 999px) min(82vw, 541px), min(44.5vw, 569px)"
            width="860"
            height="860"
            alt={c.portraitAlt}
            fetchpriority="high"
          />
        </div>
        <p className="hero-name">
          <strong>{c.name}</strong>
          <span className="hero-wide">
            <T>{t.role}</T>
          </span>
          <span className="hero-narrow">
            <T>{t.roleShort}</T>
          </span>
        </p>
        <div className="hero-text">
          <p className="hero-kicker">{t.heading}</p>
          <p className="hero-lead">
            <T>{t.text}</T>
          </p>
          <div className="hero-actions">
            <Button href="#anfrage">{c.ask}</Button>
            <ArrowLink href={to('talk')}>{t.talkLink}</ArrowLink>
            <ArrowLink className="arrow-link hero-narrow" href={to('guests')}>
              {t.guestsLink}
            </ArrowLink>
          </div>
        </div>
        <p className="hero-facts">
          <T>{t.facts}</T>
        </p>
      </div>
    </section>
  );
}

function Occasions({ t }) {
  return (
    <Section tone="grey" id="veranstaltung">
      <H2>{t.heading}</H2>
      <ul className="thirds">
        {t.list.map((occasion) => (
          <li key={occasion.title}>
            <h3 className="display">{occasion.title}</h3>
            <p>
              <T>{occasion.text}</T>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function NextTour({ t }) {
  const { lang, to } = useSite();
  const next = pick(tour, lang);
  if (useOver(next.over)) return null;
  return (
    <div className="next-tour">
      <H2>{t.heading}</H2>
      <h3>{next.name}</h3>
      <p className="muted">
        <T>{t.text}</T>
      </p>
      <TourLine tour={next} />
      <ArrowLink href={to('tour')}>{t.link}</ArrowLink>
    </div>
  );
}

function Appearances({ t }) {
  return (
    <Section tone="dark-red" id="auftritte" className="stages">
      <NextTour t={t.next} />
      <div className="columns" id="berichte">
        <div>
          <H2>{t.past.heading}</H2>
          <ul className="dates">
            {t.past.events.map((event) => (
              <li key={event.href}>
                <span className="muted">{event.date}</span>
                <strong>{event.city}</strong>
                <T>{`[${event.event}](${event.href})`}</T>
              </li>
            ))}
          </ul>
          <p className="muted">
            <T>{t.past.text}</T>
          </p>
        </div>
        <figure className="quote">
          <blockquote className="display">
            <p>
              <T>{t.quote.text}</T>
            </p>
          </blockquote>
          <figcaption className="muted">
            <T>{t.quote.by}</T>
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}

/** All variants share one grid cell, so nothing below moves when the industry changes. */
function Steady({ className, texts, current }) {
  return (
    <p className={`steady ${className}`}>
      {texts.map((text, i) => (
        <span key={text} className={i === current ? 'shown' : undefined}>
          <T>{text}</T>
        </span>
      ))}
    </p>
  );
}

function Industries({ t }) {
  const [current, choose] = useState(0);
  return (
    <Section tone="grey" id="branchen">
      <H2>{t.heading}</H2>
      <Lead>{t.text}</Lead>
      <div className="chips" role="group" aria-label={t.label}>
        {t.list.map((industry, i) => (
          <button key={industry.name} type="button" className="chip" aria-pressed={i === current} onClick={() => choose(i)}>
            {industry.name}
          </button>
        ))}
      </div>
      <div className="scene" aria-live="polite">
        <div>
          <Steady className="scene-place" texts={t.list.map((industry) => `${t.monday} ${industry.at}`)} current={current} />
          <Steady className="scene-text" texts={t.list.map((industry) => industry.scene)} current={current} />
        </div>
        <Steady className="display scene-question" texts={t.list.map((industry) => industry.question)} current={current} />
      </div>
      <p className="source">
        <T>{t.source}</T>
      </p>
    </Section>
  );
}

function Tests({ t }) {
  const { c, lang, to } = useSite();
  return (
    <Section id="tests">
      <H2>{t.heading}</H2>
      <Lead>{t.text}</Lead>
      <ul className="tests">
        {pick(starters, lang).map((test) => (
          <li key={test.href}>
            <div>
              <h3>
                <T>{test.question}</T>
              </h3>
              <p className="muted">
                <T>{test.by}</T>
              </p>
            </div>
            <ArrowLink href={test.href}>{test.button}</ArrowLink>
          </li>
        ))}
      </ul>
      <ArrowLink href={to('resources')}>{c.allTests}</ArrowLink>
    </Section>
  );
}

export default function Home() {
  const { c, lang, to } = useSite();
  const t = pick(home, lang);
  return (
    <>
      <Hero t={t.hero} />
      <p className="wrap proof">
        <T>{t.proof}</T>
      </p>
      <Occasions t={t.occasions} />
      <Appearances t={t} />
      <Industries t={t.industries} />
      <Emergency />
      <Tests t={t.tests} />
      <AboutMe />
      <Contact />
      <p className="wrap guests-line">
        <strong>{t.guests}</strong>
        <ArrowLink href={to('guests')}>{c.toChecklist}</ArrowLink>
      </p>
    </>
  );
}
