import { useState } from 'react';
import Contact from '../components/Contact.jsx';
import { ArrowLink, Button, CopyButton, H2, Lead, Plus, Section, T, usePhone, useSite } from '../components/ui.jsx';
import { talk } from '../content/talk.js';
import { pick } from '../i18n.js';

function Program({ t }) {
  return (
    <Section tone="light" id="ablauf">
      <H2>{t.heading}</H2>
      <div className="program">
        <div className="program-head" aria-hidden="true">
          <span className="live-key">{t.legend}</span>
          <span>{t.seeLabel}</span>
          <span>{t.aboutLabel}</span>
        </div>
        <ol>
          {t.parts.map((part) => (
            <li key={part.title} className={part.live ? 'program-row live' : 'program-row'}>
              <h3>
                <span>
                  <T>{part.title}</T>
                </span>
                {part.live && <span className="live-tag">{t.live}</span>}
              </h3>
              <p>
                <strong className="phone-only">{t.seeLabel}: </strong>
                <T>{part.see}</T>
              </p>
              <p>
                <strong className="phone-only">{t.aboutLabel}: </strong>
                <T>{part.about}</T>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function ForWhom({ t }) {
  return (
    <Section tone="panel">
      <div className="columns">
        <div>
          <H2>{t.joinIn.heading}</H2>
          <Lead>{t.joinIn.text}</Lead>
          <dl className="ruled">
            {t.joinIn.questions.map((question) => (
              <div key={question.title}>
                <dt><T>{question.title}</T></dt>
                <dd><T>{question.text}</T></dd>
              </div>
            ))}
          </dl>
          <p className="strong-note"><T>{t.joinIn.call}</T></p>
        </div>
        <div>
          <H2>{t.occasions.heading}</H2>
          <ul className="ruled first-space">
            {t.occasions.list.map((occasion) => (
              <li key={occasion.title}>
                <h3><T>{occasion.title}</T></h3>
                <p><T>{occasion.text}</T></p>
                <p className="proof">
                  {t.occasions.proof} {occasion.before}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/** A grid of answers on wide screens, one answer at a time on the phone. */
function Questions({ t }) {
  const phone = usePhone();
  const [open, setOpen] = useState(-1);
  return (
    <Section tone="light" id="fragen">
      <H2>{t.heading}</H2>
      <div className="faq">
        {t.list.map((entry, i) => (
          <div key={entry.q} className={open === i ? 'faq-item open' : 'faq-item'}>
            <h3>
              {phone ? (
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>
                    <T>{entry.q}</T>
                  </span>
                  <Plus />
                </button>
              ) : (
                <span className="faq-question">
                  <span>
                    <T>{entry.q}</T>
                  </span>
                  <Plus />
                </span>
              )}
            </h3>
            <p className="faq-answer">
              <T>{entry.a}</T>
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Invitation({ t, title }) {
  return (
    <Section id="einladung">
      <div className="columns">
        <div>
          <H2>{t.invitationLink}</H2>
          <Lead>{t.invitation.text}</Lead>
          <div className="actions">
            <CopyButton label={t.invitation.button} text={`${title}\n\n${t.invitation.body}`} />
          </div>
        </div>
        <div className="invitation">
          <p className="invitation-title">{title}</p>
          <p>
            <T>{t.invitation.body}</T>
          </p>
        </div>
      </div>
    </Section>
  );
}

export default function Talk() {
  const { c, lang } = useSite();
  const t = pick(talk, lang);
  return (
    <>
      <section className="talk-hero tone-dark">
        <div className="wrap">
          <div className="digits red-digits" aria-hidden="true">
            0:45
          </div>
          <div className="talk-intro">
            <div>
              <h1 className="h1">
                <span>{c.title[0]}</span> <span>{c.title[1]}</span>
              </h1>
              <Lead>{t.lead}</Lead>
              <div className="actions">
                <Button href="#anfrage">{c.ask}</Button>
                <ArrowLink href="#einladung">{t.invitationLink}</ArrowLink>
              </div>
            </div>
            <dl className="ruled facts">
              {t.facts.map((fact) => (
                <div key={fact.title}>
                  <dt><T>{fact.title}</T></dt>
                  <dd>
                    <T>{fact.text}</T>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <Program t={t.program} />
      <ForWhom t={t} />
      <Questions t={t.faq} />
      <Invitation t={t} title={c.title.join(' ')} />
      <Contact />
    </>
  );
}
