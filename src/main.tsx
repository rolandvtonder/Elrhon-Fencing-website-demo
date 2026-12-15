import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App';
import {stripBase} from './lib/url';
import {findRoute} from './routes';
import './index.css';

const path = stripBase(window.location.pathname);
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
);

// Built pages arrive already rendered (see scripts/prerender.mjs): hydrate
// them. In `npm run dev` the page is empty, so render from scratch.
if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  document.title = findRoute(path).title;
  createRoot(root).render(app);
}
