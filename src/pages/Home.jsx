import { useState } from 'react';
import small from '../assets/werner-560.webp';
import large from '../assets/werner-860.webp';
import fox from '../assets/spiel-fuchsjagd.webp';
import Contact from '../components/Contact.jsx';
import ForgedMail from '../components/ForgedMail.jsx';
import TourLine from '../components/TourLine.jsx';
import { ArrowLink, Button, H2, Lead, Section, T, useOver, useSite } from '../components/ui.jsx';
import { home } from '../content/home.js';
import { tour } from '../content/tour.js';
import { pick } from '../i18n.js';
import { GAMES } from '../site.js';

const minutes = (time) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

// The picker's axis runs from 4:00 to 9:30, the weekend's from Friday noon to Monday noon. Both are drawn to scale.
const AXIS_START = 4 * 60;
const AXIS_LENGTH = 5.5 * 60;
const WEEKEND = 3 * 24 * 60;
const CLICK = 2 * 60 + 40; // Friday 14:40
const PIXELS_PER_MINUTE = 1.5; // narrow layout

const percent = (part, whole) => `${((part / whole) * 100).toFixed(3)}%`;
const hoursAlone = (time) => 60 * 60 + minutes(time) - CLICK;

function useWords(clock) {
  const { lang } = useSite();
  return lang === 'de'
    ? { where: `Montag, ${clock.time} Uhr, ${clock.at}`, seen: `${clock.time} Uhr` }
    : { where: `Monday, ${clock.time} am, ${clock.at}`, seen: `${clock.time} am` };
}

function Hero({ t, clock }) {
  const { c, to } = useSite();
  const { where } = useWords(clock);
  return (
    <section className="hero tone-dark">
      <div className="wrap hero-in">
        <div className="hero-stage">
          <div className="digits red-digits" aria-hidden="true">
            {clock.time}
          </div>
          <img
            className="hero-photo"
            src={large}
            srcSet={`${small} 560w, ${large} 860w`}
            sizes="(max-width: 760px) 80vw, min(46vw, 584px)"
            width="860"
            height="860"
            alt={c.portraitAlt}
            fetchpriority="high"
          />
        </div>
        <div className="hero-text">
          <p className="where">{where}</p>
          <h1 className="h1">
            <span>{c.title[0]}</span> <span>{c.title[1]}</span>
          </h1>
          <Lead>{c.subtitle}</Lead>
          <div className="actions">
            <Button href="#anfrage">{c.ask}</Button>
            <ArrowLink href={to('guests')}>{t.thereLink}</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** All variants share one grid cell, so nothing below moves when the industry changes. */
function Steady({ className, texts, current }) {
  return (
    <p className={`steady ${className}`}>
      {texts.map((text, i) => (
        <span key={text} className={i === current ? 'shown' : undefined}>
          {text}
        </span>
      ))}
    </p>
  );
}

/** Chronological order on the axis. "Your company" stands above it, the industries alternate below. */
const ORDER = [1, 2, 3, 4, 0, 5, 6, 7, 8];
const NARROW_LEFT = new Set([0, 1, 3, 5, 7]);

function Picker({ t, current, choose }) {
  const clock = t.clocks[current];
  const { where } = useWords(clock);
  const place = (time) => ({
    '--x': percent(minutes(time) - AXIS_START, AXIS_LENGTH),
    '--y': `${(minutes(time) - AXIS_START) * PIXELS_PER_MINUTE}px`,
  });
  return (
    <Section id="uhr" className="picker">
      <H2>{t.picker.heading}</H2>
      <Lead>{t.picker.text}</Lead>
      <p className="hint"><T>{t.picker.hint}</T></p>
      <div className="axis" role="group" aria-label={t.picker.heading}>
        <span className="axis-ruler" aria-hidden="true" />
        {ORDER.map((i) => (
          <button
            key={i}
            type="button"
            className={`mark ${i === 0 ? 'mark-top' : i % 2 ? 'mark-near' : 'mark-far'} ${NARROW_LEFT.has(i) ? 'mark-left' : 'mark-right'}`}
            style={place(t.clocks[i].time)}
            aria-pressed={i === current}
            onClick={() => choose(i)}
          >
            <span className="mark-time">{t.clocks[i].time}</span> <span className="mark-name">{t.clocks[i].name}</span>
          </button>
        ))}
        <span className="axis-hand" aria-hidden="true" style={place(clock.time)} />
      </div>
      <div className="scene" aria-live="polite">
        <p className="where">{where}</p>
        <Steady className="scene-text" texts={t.clocks.map((entry) => entry.scene)} current={current} />
      </div>
      <div className="first-minute">
        <h3 className="h2 smaller"><T>{t.firstMinute.heading}</T></h3>
        <ol className="thirds">
          {t.firstMinute.steps.map((step) => (
            <li key={step.title}>
              <h4><T>{step.title}</T></h4>
              <p><T>{step.text}</T></p>
            </li>
          ))}
        </ol>
        <p className="source">
          <T>{t.firstMinute.source}</T>
        </p>
        <div aria-live="polite">
          <p className="muted then"><T>{t.firstMinute.then}</T></p>
          <Steady className="question" texts={t.clocks.map((entry) => entry.question)} current={current} />
        </div>
      </div>
    </Section>
  );
}

function Weekend({ t, clock }) {
  const { seen } = useWords(clock);
  const alone = hoursAlone(clock.time);
  const bar = { marginLeft: percent(CLICK, WEEKEND), width: percent(alone, WEEKEND) };
  return (
    <div className="weekend">
      <div className="weekend-labels slide" style={bar}>
        <p>
          <strong>{t.weekend.click}</strong>
          <br />
          {t.weekend.clickText}
        </p>
        <p>
          <strong>{seen}</strong>
          <br />
          {t.weekend.seenText}
        </p>
      </div>
      <div className="weekend-bar slide" style={bar}>
        <span className="weekend-hours">
          {Math.floor(alone / 60)} {t.weekend.hours}
        </span>
        <span className="weekend-alone">{t.weekend.alone}</span>
      </div>
      <ol className="weekend-days">
        {t.weekend.days.map((day, i) => (
          <li key={day}>
            <span className="wide-only">{day}</span>
            <span className="phone-only">{t.weekend.daysShort[i]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function OnStage({ t, clock }) {
  const { c, to } = useSite();
  return (
    <Section tone="light">
      <H2>{t.weekend.heading}</H2>
      <Weekend t={t} clock={clock} />
      <div className="columns after-weekend">
        <div>
          <H2>{c.stage.heading}</H2>
          <ForgedMail sender={clock.sender} subject={clock.subject} />
        </div>
        <div>
          <ol className="rows">
            {t.stage.steps.map((step) => (
              <li key={step.title}>
                <h3>
                  <T>{step.title}</T>
                </h3>
                <p><T>{step.text}</T></p>
              </li>
            ))}
          </ol>
          <ArrowLink href={to('talk')}>{c.moreTalk}</ArrowLink>
        </div>
      </div>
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
      <h3 className="h3">{next.name}</h3>
      <p className="muted"><T>{t.text}</T></p>
      <TourLine tour={next} />
      <ArrowLink href={to('tour')}>{t.link}</ArrowLink>
    </div>
  );
}

function Appearances({ t }) {
  return (
    <Section id="auftritte">
      <NextTour t={t.next} />
      <div className="columns">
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
          <p className="muted note"><T>{t.past.text}</T></p>
        </div>
        <figure className="quote">
          <blockquote>
            <p className="h2 smaller"><T>{t.quote.text}</T></p>
          </blockquote>
          <figcaption className="muted">
            <T>{t.quote.by}</T>
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}

function TryIt({ t }) {
  const { c, links, to } = useSite();
  const row = (clock, question, link, picture) => (
    <li>
      <p className="try-clock">{clock}</p>
      <div>
        <h3>
          <T>{question}</T>
        </h3>
        {link}
      </div>
      {picture}
    </li>
  );
  return (
    <Section tone="light">
      <div className="columns">
        <div>
          <H2>{t.tryIt.heading}</H2>
          <Lead>{t.tryIt.text}</Lead>
          <div className="actions">
            <Button href={to('resources')}>{c.allResources}</Button>
          </div>
        </div>
        <ul className="try">
          {row('0:02', t.tryIt.domain, <ArrowLink href={links.scan}>{c.checkDomain}</ArrowLink>)}
          {row('0:20', t.tryIt.quiz, <ArrowLink href={links.phishingQuiz}>{t.tryIt.quizLink}</ArrowLink>)}
          {row(
            t.tryIt.breakLabel,
            t.tryIt.game,
            <ArrowLink href={GAMES.fuchsjagd} newTab>
              {t.tryIt.gameLink}
            </ArrowLink>,
            <img src={fox} alt="" width="560" height="560" loading="lazy" />,
          )}
        </ul>
      </div>
    </Section>
  );
}

export default function Home() {
  const { lang } = useSite();
  const t = pick(home, lang);
  const [current, choose] = useState(0);
  const clock = t.clocks[current];
  return (
    <>
      <Hero t={t} clock={clock} />
      <Picker t={t} current={current} choose={choose} />
      <OnStage t={t} clock={clock} />
      <Appearances t={t} />
      <TryIt t={t} />
      <Contact />
    </>
  );
}
