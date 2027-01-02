import { useState } from 'react';
import AboutMe from '../components/AboutMe.jsx';
import Contact from '../components/Contact.jsx';
import { ArrowLink, Button, CopyButton, H2, Lead, PageTop, Plus, Section, T, usePhone, useSite } from '../components/ui.jsx';
import { talk } from '../content/talk.js';
import { pick } from '../i18n.js';

function Top({ t }) {
  const { c } = useSite();
  const facts = (
    <>
      <h2>{t.factsHeading}</h2>
      <dl className="facts">
        {t.facts.map((fact) => (
          <div key={fact.title}>
            <dt>
              <T>{fact.title}</T>
            </dt>
            <dd>
              <T>{fact.text}</T>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
  return (
    <PageTop title={t.heading} lead={t.lead} aside={facts}>
      <div className="actions">
        <Button href="#anfrage">{c.ask}</Button>
        <ArrowLink href="#einladung">{t.invitationLink}</ArrowLink>
      </div>
    </PageTop>
  );
}

function Program({ t }) {
  return (
    <Section id="ablauf">
      <H2>{t.heading}</H2>
      <div className="program">
        <div className="program-head muted" aria-hidden="true">
          <span>{t.seeLabel}</span>
          <span>{t.aboutLabel}</span>
        </div>
        <ol>
          {t.parts.map((part) => (
            <li key={part.title} className="program-row">
              <h3>
                <span>
                  <T>{part.title}</T>
                </span>
                {part.live && <span className="tag">{t.live}</span>}
              </h3>
              <p>
                <strong className="program-label">{t.seeLabel}: </strong>
                <T>{part.see}</T>
              </p>
              <p>
                <strong className="program-label">{t.aboutLabel}: </strong>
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
    <Section tone="grey">
      <div className="columns">
        <div>
          <H2>{t.joinIn.heading}</H2>
          <Lead>{t.joinIn.text}</Lead>
          <dl className="ruled">
            {t.joinIn.questions.map((question) => (
              <div key={question.title}>
                <dt>
                  <T>{question.title}</T>
                </dt>
                <dd>
                  <T>{question.text}</T>
                </dd>
              </div>
            ))}
          </dl>
          <p className="strong-note">
            <T>{t.joinIn.call}</T>
          </p>
        </div>
        <div>
          <H2>{t.occasions.heading}</H2>
          <ul className="ruled">
            {t.occasions.list.map((occasion) => (
              <li key={occasion.title}>
                <h3>
                  <T>{occasion.title}</T>
                </h3>
                <p>
                  <T>{occasion.text}</T>
                </p>
                <p className="muted before">
                  {t.occasions.proof} <T>{occasion.before}</T>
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
    <Section id="fragen">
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
    <Section tone="grey" id="einladung">
      <div className="columns">
        <div>
          <H2>{t.invitationLink}</H2>
          <Lead>{t.invitation.text}</Lead>
          <div className="actions">
            <CopyButton label={t.invitation.button} text={`${title}\n\n${t.invitation.body}`} />
          </div>
        </div>
        <div className="invitation">
          <p className="display">{title}</p>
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
      <Top t={t} />
      <Program t={t.program} />
      <ForWhom t={t} />
      <Questions t={t.faq} />
      <Invitation t={t} title={c.title} />
      <AboutMe />
      <Contact />
    </>
  );
}
