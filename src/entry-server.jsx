import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';
import { PageMetaCollector } from './components/PageMeta.jsx';

/**
 * Renders one route to static HTML at build time (see
 * scripts/prerender.mjs). Returns the markup plus the title and
 * description that page's PageMeta declared.
 */
export function render(url) {
  const collector = {};
  const html = renderToString(
    <React.StrictMode>
      <MemoryRouter initialEntries={[url]}>
        <PageMetaCollector.Provider value={collector}>
          <App />
        </PageMetaCollector.Provider>
      </MemoryRouter>
    </React.StrictMode>,
  );
  return { html, title: collector.title, description: collector.description };
}
