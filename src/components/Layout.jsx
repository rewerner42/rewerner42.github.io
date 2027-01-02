import { useState } from 'react';
import { COMPANY, PATHS } from '../site.js';
import Ticker from './Ticker.jsx';
import { useSite } from './ui.jsx';

function Header() {
  const { c, lang, page, to } = useSite();
  const [open, setOpen] = useState(false);
  const other = lang === 'de' ? 'en' : 'de';
  const links = [
    ['talk', to('talk')],
    ['stages', `${page === 'home' ? '' : to('home')}#auftritte`],
    ['resources', to('resources')],
    ['about', to('about')],
    ['guests', to('guests')],
  ];
  return (
    <header className="site-header wrap" onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}>
      <div className="identity">
        <a className="brand" href={to('home')}>
          {c.name}
        </a>
        <span className="descriptor">{c.descriptor}</span>
      </div>
      <button type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {c.menu}
      </button>
      <nav id="menu" className={open ? 'nav open' : 'nav'} aria-label={c.menuLabel}>
        {links.map(([key, href]) => (
          <a key={key} href={href} aria-current={key === page ? 'page' : undefined} onClick={() => setOpen(false)}>
            {c.nav[key]}
          </a>
        ))}
        <a className="other-language" href={(PATHS[page] ?? PATHS.home)[other]} hrefLang={other} lang={other}>
          {c.otherLanguage}
        </a>
      </nav>
    </header>
  );
}

function Footer() {
  const { c, page, to } = useSite();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <strong>{c.name}</strong>
        {['imprint', 'privacy'].map((key) => (
          <a key={key} href={to(key)} aria-current={key === page ? 'page' : undefined}>
            {c.nav[key]}
          </a>
        ))}
        <a href={`mailto:${COMPANY.mail}`}>{COMPANY.mail}</a>
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  const { c } = useSite();
  return (
    <div className="page">
      <a className="skip" href="#inhalt">
        {c.skip}
      </a>
      <div className="site">
        <Header />
        <main id="inhalt" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </div>
      <Ticker label={c.tickerLabel} />
    </div>
  );
}
