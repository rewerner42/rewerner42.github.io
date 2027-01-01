import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { pageFromPath } from './site.js';

const legal = () => import('./pages/Legal.jsx');
const pages = {
  home: () => import('./pages/Home.jsx'),
  talk: () => import('./pages/Talk.jsx'),
  resources: () => import('./pages/Resources.jsx'),
  guests: () => import('./pages/Guests.jsx'),
  about: () => import('./pages/About.jsx'),
  tour: () => import('./pages/Tour.jsx'),
  imprint: legal,
  privacy: legal,
  notFound: () => import('./pages/NotFound.jsx'),
};

// The build writes page and language into #root. The dev server has no prerendered pages and goes by the address.
const root = document.getElementById('root');
const { page, lang } = root.dataset.page ? root.dataset : pageFromPath(window.location.pathname);
const { default: Page } = await pages[page]();
const app = <App Page={Page} page={page} lang={lang} />;

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
