import { StrictMode } from 'react';
import Layout from './components/Layout.jsx';
import { SiteProvider } from './components/ui.jsx';
import { common } from './content/common.js';
import { pick } from './i18n.js';
import { LINKS } from './site.js';

export default function App({ Page, page, lang }) {
  return (
    <StrictMode>
      <SiteProvider value={{ page, lang, c: pick(common, lang), links: pick(LINKS, lang) }}>
        <Layout>
          <Page />
        </Layout>
      </SiteProvider>
    </StrictMode>
  );
}
