import {areas} from '../data/areas';
import {services} from '../data/services';
import {useFitText} from '../hooks/useFitText';
import {business, hours, hoursText, tel, whatsapp} from '../site';
import {IconFacebook, IconMail, IconPhone, IconPin, IconWhatsApp} from './Icons';
import {menuItems} from './Menu';
import {u} from '../lib/url';

export function Footer() {
  const word = useFitText<HTMLSpanElement>();
  return (
    <footer className="relative overflow-hidden bg-ink pt-20 text-white">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <p className="caps text-sky">Elrhon Fencing</p>
          <p className="mt-4 max-w-sm text-white/75">
            Fencing, gates, gate automation and electric fencing for homes, businesses and industry in Cape Town and the Western Cape. Free quotations.
          </p>
          <ul className="mt-8 space-y-3 text-white/85">
            <li>
              <a href={tel} className="flex items-center gap-3 hover:text-sky">
                <IconPhone /> {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsapp()} target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-sky">
                <IconWhatsApp /> WhatsApp us
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="flex items-center gap-3 break-all hover:text-sky">
                <IconMail /> {business.email}
              </a>
            </li>
            <li>
              <a href={business.mapsUrl} target="_blank" rel="noopener" className="flex items-start gap-3 hover:text-sky">
                <IconPin className="mt-1 size-5 shrink-0" />
                <span>
                  {business.street}, {business.suburb}, {business.city}, {business.postcode}
                </span>
              </a>
            </li>
            <li>
              <a href={business.facebook} target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-sky">
                <IconFacebook /> Follow us on Facebook
              </a>
            </li>
          </ul>
          <p className="caps mt-8 text-white/45">Opening hours</p>
          <p className="mt-2 text-white/75">
            {hours.map((h) => `${h.short} ${hoursText(h)}`).join(' · ')}
          </p>
        </div>

        <nav aria-label="Services" className="md:col-span-3">
          <p className="caps text-white/45">Services</p>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={u(`/services/${s.slug}/`)} className="text-white/85 hover:text-sky">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Areas we serve" className="md:col-span-3">
          <p className="caps text-white/45">Areas we serve</p>
          <ul className="mt-4 space-y-2">
            {areas.map((a) => (
              <li key={a.slug}>
                <a href={u(`/areas/${a.slug}/`)} className="text-white/85 hover:text-sky">
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <p className="caps text-white/45">Company</p>
          <ul className="mt-4 space-y-2">
            {menuItems.map((m) => (
              <li key={m.href}>
                <a href={u(m.href)} className="text-white/85 hover:text-sky">
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-20 px-5 md:px-10" aria-hidden>
        <span ref={word} className="display inline-block whitespace-nowrap text-white/[0.07]">
          Elrhon <span className="it">Fencing</span>
        </span>
      </div>

      <div className="border-t border-white/10 px-5 py-6 pb-24 md:px-10 md:pb-6">
        <p className="caps text-white/45">
          © {new Date().getFullYear()} {business.name} · {business.suburb}, {business.city} · Fencing · Gates · Automation · Electric fencing
        </p>
      </div>
    </footer>
  );
}
