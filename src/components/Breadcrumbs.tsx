import {u} from '../lib/url';
export type Crumb = {name: string; path: string};

export function Breadcrumbs({items}: {items: Crumb[]}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="caps flex flex-wrap items-center gap-2 text-white/60">
        {items.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-white">
                {c.name}
              </span>
            ) : (
              <a href={u(c.path)} className="hover:text-white">
                {c.name}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
