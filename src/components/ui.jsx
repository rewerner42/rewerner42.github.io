import { createContext, Fragment, useContext, useEffect, useState } from 'react';
import { PATHS } from '../site.js';

const SiteContext = createContext(null);
export const SiteProvider = SiteContext.Provider;

/** Current page, language, the shared words and a helper for links to other pages in the same language. */
export function useSite() {
  const site = useContext(SiteContext);
  return { ...site, to: (page) => PATHS[page][site.lang] };
}

const isExternal = (href) => /^https?:/.test(href);

export function Link({ href, newTab = isExternal(href), children, ...rest }) {
  const extra = newTab ? { target: '_blank', rel: 'noopener' } : {};
  return (
    <a href={href} {...extra} {...rest}>
      {children}
    </a>
  );
}

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\n|E-Mails?|NIS-2|EU-US|Live-Hack(?:ing)?|IT-\p{L}+|[\w-]+\.(?:de|com)\b)/u;
const WHOLE = /^(E-Mails?|NIS-2|EU-US|Live-Hack(ing)?|IT-\p{L}+|[\w-]+\.(de|com))$/u;
const TOGETHER = /\bI (?=[a-z])|Reineke (?=Technik)|(?:§|Art\.|section) \d+(?: \(\w\))*|(?:Abs|Nr|Buchst|no)\. (?=\w)|(?:Seite|page|Punkt|point) (?=\d)|\d\.? (?=(?:Minuten?|minutes?|Stunden?|hours?|Uhr|am|pm|Januar|January|Februar|February|März|March)\b)/g;
const keepTogether = (text) => String(text).replace(TOGETHER, (match) => match.replaceAll(' ', '\u00a0'));

/** Text from the content files: [label](address) becomes a link, **text** is bold, line breaks stay, "E-Mail", "Reineke Technik", "Art. 6", "15 Minuten" or "ihre-firma.de" never fall apart. */
export function T({ children }) {
  return keepTogether(children)
    .split(TOKEN)
    .map((part, i) => {
      if (part === '\n') return <br key={i} />;
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (WHOLE.test(part)) {
        return (
          <span key={i} className="nowrap">
            {part}
          </span>
        );
      }
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        return (
          <Link key={i} href={link[2]}>
            <T>{link[1]}</T>
          </Link>
        );
      }
      return <Fragment key={i}>{part}</Fragment>;
    });
}

/** Text with an arrow that stays next to the last word, also when the text takes two lines. */
export function WithArrow({ children }) {
  const words = keepTogether(children).split(' ');
  const last = words.pop();
  return (
    <>
      <T>{words.map((word) => `${word} `).join('')}</T>
      <span className="nowrap">
        <T>{last}</T>
        <svg className="arrow" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
          <path d="M3.5 10h12.5M11 5l5 5-5 5" />
        </svg>
      </span>
    </>
  );
}

export const Plus = () => (
  <svg className="plus" aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
    <path d="M2 11h18" />
    <path className="plus-v" d="M11 2v18" />
  </svg>
);

/** A band across the page: "light" is white, "grey", "red" and "dark-red" are what they say. */
export function Section({ tone = 'light', id, className = '', children }) {
  return (
    <section id={id} className={`sec tone-${tone} ${className}`.trim()}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/** Top of every page but the home page: a white headline, then a grey panel with the text on the left and the quickest way in on the right. */
export function PageTop({ title, long = false, lead, aside, children }) {
  return (
    <section>
      <div className="wrap">
        <h1 className={long ? 'display title title-long' : 'display title'}>
          <T>{title}</T>
        </h1>
      </div>
      <div className="panel tone-grey">
        <div className="wrap panel-in">
          <div>
            {lead && <Lead>{lead}</Lead>}
            {children}
          </div>
          <div className="aside">{aside}</div>
        </div>
      </div>
    </section>
  );
}

export const H2 = ({ children, className = '' }) => (
  <h2 className={`display h2 ${className}`.trim()}>
    <T>{children}</T>
  </h2>
);

export const Lead = ({ children, className = '' }) => (
  <p className={`lead ${className}`.trim()}>
    <T>{children}</T>
  </p>
);

export const Button = ({ children, ...rest }) => (
  <Link className="btn" {...rest}>
    <span>
      <T>{children}</T>
    </span>
  </Link>
);

export const ArrowLink = ({ children, ...rest }) => (
  <Link className="arrow-link" {...rest}>
    <WithArrow>{children}</WithArrow>
  </Link>
);

export function CopyButton({ text, label, className = 'btn' }) {
  const { c } = useSite();
  const [state, setState] = useState('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('done');
    } catch {
      setState('failed');
    }
  };
  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">{{ idle: label, done: c.copied, failed: c.copyFailed }[state]}</span>
    </button>
  );
}

export const mailto = (address, subject, body) =>
  `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;

/** False while rendering on the server and during hydration, then the real answer. CSS already hides what must be hidden. */
export function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)');
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return phone;
}

/** True once this day has come. Starts as false everywhere, so the first render matches the finished HTML file. */
export function useOver(day) {
  const [over, setOver] = useState(false);
  useEffect(() => setOver(new Date() >= new Date(day)), [day]);
  return over;
}
