import {business, whatsapp} from '../site';
import {IconWhatsApp} from './Icons';
import {Logo} from './Logo';
import {u} from '../lib/url';

/**
 * The fixed pieces that sit over every page: the logo (top left, drawn with
 * mix-blend-difference so it reads on photos and on paper), the menu button
 * (top right) and the quote buttons (bottom right).
 */
export function Chrome({menuOpen, onMenu, path}: {menuOpen: boolean; onMenu: () => void; path: string}) {
  const onContact = path === '/contact/';
  return (
    <>
      <a
        href={u('/')}
        aria-label={`${business.name} — home`}
        className="fixed top-5 left-5 z-[55] text-[19px] text-white mix-blend-difference md:top-7 md:left-10"
      >
        <Logo mono />
      </a>

      <button
        type="button"
        onClick={onMenu}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        className={`caps fixed top-5 right-5 z-[55] flex min-h-11 items-center gap-4 border px-6 py-3 backdrop-blur-md transition-colors duration-500 md:top-7 md:right-8 ${
          menuOpen ? 'border-ink bg-white text-ink' : 'border-white/15 bg-ink/55 text-white hover:bg-ink/80'
        }`}
      >
        {menuOpen ? 'Close' : 'Menu'}
        <span aria-hidden className={`text-[18px] leading-none transition-transform duration-500 ease-silk ${menuOpen ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>

      {/* On the contact page the page itself is the call to action, so on phones
          these buttons step aside rather than cover the form. */}
      <div className={`fixed right-5 bottom-5 z-[55] flex md:right-8 md:bottom-7 ${onContact ? 'max-md:hidden' : ''}`}>
        <a
          href={whatsapp()}
          target="_blank"
          rel="noopener"
          aria-label="Chat to Elrhon Fencing on WhatsApp"
          className="flex size-[52px] items-center justify-center bg-white text-ink transition-colors hover:bg-sky"
        >
          <IconWhatsApp className="size-6" />
        </a>
        <a
          href={onContact ? '#quote' : u('/contact/#quote')}
          className={`caps flex items-center px-7 transition-colors duration-500 ${menuOpen ? 'bg-sky text-ink' : 'bg-blue text-white hover:bg-navy'}`}
        >
          Free <em className="ml-1.5 font-medium normal-case not-italic tracking-[0.06em]">quote</em>
        </a>
      </div>
    </>
  );
}
