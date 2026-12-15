/**
 * Site-relative links. The site can be served from the root of a domain
 * (elrhonfencing.co.za) or from a sub-folder (the GitHub Pages demo at
 * /Elrhon-Fencing-website-demo/). Every internal link and file path goes
 * through `u()`, which adds that folder; on a normal domain it changes nothing.
 */
const BASE = import.meta.env.BASE_URL; // always ends in "/"

export const u = (path: string) => (path.startsWith('/') ? BASE + path.slice(1) : path);

/** The page path without the sub-folder, e.g. "/Elrhon-…-demo/about/" → "/about/". */
export const stripBase = (pathname: string) => (pathname.startsWith(BASE) ? `/${pathname.slice(BASE.length)}` : pathname);
