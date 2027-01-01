import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import About from './pages/About.jsx';
import Guests from './pages/Guests.jsx';
import Home from './pages/Home.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';
import Resources from './pages/Resources.jsx';
import Talk from './pages/Talk.jsx';
import Tour from './pages/Tour.jsx';

export { about } from './content/about.js';
export { common } from './content/common.js';
export { meta } from './content/meta.js';
export { talk } from './content/talk.js';
export { tour } from './content/tour.js';
export { pick } from './i18n.js';
export { COMPANY, LINKS, ORIGIN, PATHS } from './site.js';

const pages = {
  home: Home,
  talk: Talk,
  resources: Resources,
  guests: Guests,
  about: About,
  tour: Tour,
  imprint: Legal,
  privacy: Legal,
  notFound: NotFound,
};

export const render = (page, lang) => renderToString(<App Page={pages[page]} page={page} lang={lang} />);
