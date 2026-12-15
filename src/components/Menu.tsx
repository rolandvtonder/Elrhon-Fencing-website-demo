import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {business, hours, hoursText, tel, whatsapp} from '../site';
import {u} from '../lib/url';

export const menuItems = [
  {label: 'Home', href: '/'},
  {label: 'Services', href: '/services/'},
  {label: 'Projects', href: '/projects/'},
  {label: 'Guides', href: '/guides/'},
  {label: 'Areas', href: '/areas/'},
  {label: 'About', href: '/about/'},
  {label: 'Contact', href: '/contact/'},
];

/**
 * The menu: three slabs wipe in from the right one after another — ink,
 * signal blue, paper — and the paper one stays to hold the links. Hovering a
 * link runs a row of fence pales across it (see `.pales` in index.css).
 */
export function Menu({open, onClose, path}: {open: boolean; onClose: () => void; path: string}) {
  const [hover, setHover] = useState(-1);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    // Move focus into the menu once the paper slab has arrived.
    const t = window.setTimeout(() => first.current?.focus({preventScroll: true}), 420);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  const slab = (extra: string) =>
    `absolute inset-y-0 right-0 w-[min(34vw,460px)] max-md:w-full transition-transform duration-[800ms] ease-wipe ${extra} ${
      open ? 'translate-x-0' : 'translate-x-[104%]'
    }`;
  // Open: ink → blue → paper, staggered. Close: the reverse, faster.
  const delay = (k: number): CSSProperties => ({transitionDelay: `${open ? k * 0.09 : (2 - k) * 0.06}s`});

  return (
    <div id="site-menu" inert={!open} className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      {/* Click-away */}
      <button
        type="button"
        aria-label="Close menu"
        tabIndex={-1}
        onClick={onClose}
        className={`absolute inset-0 cursor-default bg-ink/40 transition-opacity duration-700 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      <div className={slab('bg-ink')} style={delay(0)} />
      <div className={slab('bg-blue')} style={delay(1)} />
      <nav
        className={slab('flex flex-col justify-between overflow-y-auto bg-paper px-8 pt-28 pb-28 text-ink md:px-11 md:pb-10')}
        style={delay(2)}
        aria-label="Main menu"
      >
        <ul onMouseLeave={() => setHover(-1)}>
          {menuItems.map((item, i) => {
            const current = item.href === '/' ? path === '/' : path.startsWith(item.href);
            return (
              <li
                key={item.href}
                className={`transition-[opacity,transform] duration-700 ease-silk ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                style={{transitionDelay: open ? `${0.42 + i * 0.06}s` : '0s'}}
              >
                <a
                  ref={i === 0 ? first : undefined}
                  href={u(item.href)}
                  aria-current={current ? 'page' : undefined}
                  onMouseEnter={() => setHover(i)}
                  className={`display pales relative inline-block py-1 text-[clamp(38px,3.6vw,56px)] transition-[opacity,color] duration-300 hover:text-blue ${
                    hover >= 0 && hover !== i ? 'opacity-35' : 'opacity-100'
                  } ${current ? 'text-blue' : ''}`}
                >
                  {i % 2 ? <span className="it">{item.label}</span> : item.label}
                  <sup className="caps absolute -right-7 top-2 text-[10px] tracking-normal text-ink/45">0{i + 1}</sup>
                </a>
              </li>
            );
          })}
        </ul>

        <div className={`mt-10 transition-opacity delay-700 duration-700 ${open ? 'opacity-100' : 'opacity-0'}`}>
          <p className="caps text-ink/50">Talk to Alfonso</p>
          <a href={tel} className="display mt-1 block text-[28px] hover:text-blue">
            {business.phoneDisplay}
          </a>
          <p className="mt-1 text-[14px] text-ink/60">
            {hours
              .filter((h) => h.open)
              .map((h) => `${h.short} ${hoursText(h)}`)
              .join(' · ')}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <a href={whatsapp()} target="_blank" rel="noopener" className="caps text-ink/80 hover:text-blue">
              WhatsApp
            </a>
            <a href={business.facebook} target="_blank" rel="noopener" className="caps text-ink/80 hover:text-blue">
              Facebook
            </a>
            <a href={`mailto:${business.email}`} className="caps text-ink/80 hover:text-blue">
              Email
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
