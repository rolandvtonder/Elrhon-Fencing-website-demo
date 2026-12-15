import {StrictMode} from 'react';
import {renderToString} from 'react-dom/server';
import App from './App';
import {findRoute, headFor, notFound, routes} from './routes';

export {routes, notFound};
export {SITE_URL} from './site';

/** Used by scripts/prerender.mjs to write one HTML file per page. */
export function render(path: string) {
  const html = renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  );
  return {html, head: headFor(findRoute(path))};
}
