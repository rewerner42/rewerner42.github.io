import { useEffect, useRef, useState } from 'react';

/**
 * The news ticker of reineke-technik.de with the same data, look and speed.
 * Locally the request goes through the proxy in vite.config.js. On the live site it goes to the company address,
 * which has to allow it (Access-Control-Allow-Origin). Until then, or if anything fails, the bar stays away.
 */
const SPEED = 50; // pixels per second, as on the company website
const LOCAL = ['localhost', '127.0.0.1'];

const newsAddress = () => (LOCAL.includes(window.location.hostname) ? '/api/news' : 'https://www.reineke-technik.de/api/news');

const day = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Europe/Berlin' });

function readItems(data) {
  if (!Array.isArray(data?.items)) return [];
  return data.items
    .filter((item) => typeof item.t === 'string' && /^https:\/\//.test(item.u) && !Number.isNaN(Date.parse(item.d)))
    .map((item) => ({ title: item.t, href: item.u, source: String(item.s ?? ''), date: day.format(new Date(item.d)) }));
}

const LinkIcon = () => (
  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="#fff">
    <path d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z" />
    <path d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z" />
  </svg>
);

export default function Ticker({ label }) {
  const [items, setItems] = useState([]);
  const [run, setRun] = useState({ copies: 2, seconds: 0 });
  const first = useRef(null);

  useEffect(() => {
    const request = new AbortController();
    fetch(newsAddress(), { signal: request.signal, credentials: 'omit' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => setItems(readItems(data)))
      .catch(() => {});
    return () => request.abort();
  }, []);

  useEffect(() => {
    if (!items.length) return undefined;
    const measure = () => {
      const width = first.current?.getBoundingClientRect().width;
      if (width) setRun({ copies: Math.max(2, Math.ceil(window.innerWidth / width) + 1), seconds: width / SPEED });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [items]);

  if (!items.length) return null;
  return (
    <div className="ticker" role="region" aria-label={label} lang="de">
      <div className="ticker-line" onBlur={(event) => (event.currentTarget.scrollLeft = 0)}>
        {Array.from({ length: run.copies }, (_, copy) => (
          <div
            key={copy}
            ref={copy ? undefined : first}
            className="ticker-set"
            aria-hidden={copy ? true : undefined}
            style={run.seconds ? { animationDuration: `${run.seconds}s` } : undefined}
          >
            {items.map((item) => (
              <span key={item.href}>
                <a href={item.href} title={item.source} target="_blank" rel="noopener noreferrer nofollow" tabIndex={copy ? -1 : undefined}>
                  {item.date} {item.title}
                  <LinkIcon />
                </a>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
