import {useRef, useState, type FormEvent} from 'react';
import {IconFacebook, IconMail, IconPhone, IconPin, IconWhatsApp} from '../components/Icons';
import {PageHero} from '../components/PageHero';
import {Container, FaqList, HoursList, RatingBadge, SectionHead} from '../components/Sections';
import {services, type Faq} from '../data/services';
import {business, mailto, tel, whatsapp} from '../site';

export const contactFaqs: Faq[] = [
  {q: 'How quickly can you come out to quote?', a: 'Call or WhatsApp us and we will arrange a site visit at a time that suits you. Being based in Bellville South, we can usually get to the Northern Suburbs quickly.'},
  {q: 'What should I send with my enquiry?', a: 'Your suburb, what you want done (fence, gate, motor, electric fence or burglar bars) and, if you can, a few photos and rough measurements of the area. WhatsApp is the easiest way to send photos.'},
  {q: 'Is the quote really free?', a: 'Yes. The site visit and written quotation are free and there is no obligation to go ahead.'},
];

type Fields = {name: string; phone: string; suburb: string; service: string; message: string};
const empty: Fields = {name: '', phone: '', suburb: '', service: '', message: ''};

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.name.trim()) e.name = 'Please enter your name.';
  if (f.phone.replace(/\D/g, '').length < 9) e.phone = 'Please enter a phone number we can call you back on, e.g. 082 123 4567.';
  if (!f.suburb.trim()) e.suburb = 'Please tell us your suburb so we can plan the site visit.';
  return e;
}

function compose(f: Fields) {
  const lines = [`Name: ${f.name}`, `Phone: ${f.phone}`, `Suburb: ${f.suburb}`];
  if (f.service) lines.push(`Service: ${f.service}`);
  if (f.message.trim()) lines.push(`Details: ${f.message.trim()}`);
  return `Hi Elrhon Fencing, I would like a free quote.\n\n${lines.join('\n')}`;
}

/**
 * Quote form without a server: it writes the enquiry into a WhatsApp message
 * (or an email) addressed to Elrhon, so the client just presses send.
 */
function QuoteForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState<'' | 'whatsapp' | 'email'>('');
  const summary = useRef<HTMLDivElement>(null);

  const set = (k: keyof Fields) => (e: {target: {value: string}}) => {
    setF((p) => ({...p, [k]: e.target.value}));
    if (errors[k]) setErrors((p) => ({...p, [k]: undefined}));
  };

  const send = (via: 'whatsapp' | 'email') => (e?: FormEvent) => {
    e?.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    const text = compose(f);
    if (via === 'whatsapp') window.open(whatsapp(text), '_blank', 'noopener');
    else window.location.href = mailto(`Quote request: ${f.service || 'fencing'} in ${f.suburb}`, text);
    setSent(via);
  };

  const errorList = Object.entries(errors).filter(([, v]) => v);
  const field = 'mt-2 block min-h-12 w-full border border-ink/25 bg-white px-4 py-3 text-[17px] text-ink outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/30';
  const label = 'caps text-ink/70';

  return (
    <form noValidate onSubmit={send('whatsapp')} className="bg-paper p-6 text-ink md:p-10" aria-labelledby="quote-title">
      <h2 id="quote-title" className="display text-[clamp(38px,3.4vw,56px)]">
        Request a <span className="it text-blue">free quote</span>
      </h2>
      <p className="mt-3 text-ink/70">Fill this in and press send. It opens WhatsApp (or your email) with your details ready to go to Alfonso.</p>

      {errorList.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="mt-6 border-l-4 border-red-600 bg-red-50 p-4 text-[15px] text-red-800">
          <p className="font-semibold">Please check {errorList.length === 1 ? 'this field' : 'these fields'}:</p>
          <ul className="mt-1 list-disc pl-5">
            {errorList.map(([k, v]) => (
              <li key={k}>
                <a href={`#q-${k}`} className="underline">
                  {v}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="q-name" className={label}>
            Your name <span className="text-blue">*</span>
          </label>
          <input id="q-name" name="name" autoComplete="name" required value={f.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} className={field} />
          {errors.name && <p id="e-name" className="mt-1.5 text-[14px] text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="q-phone" className={label}>
            Phone number <span className="text-blue">*</span>
          </label>
          <input id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required value={f.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined} className={field} />
          {errors.phone && <p id="e-phone" className="mt-1.5 text-[14px] text-red-700">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="q-suburb" className={label}>
            Suburb <span className="text-blue">*</span>
          </label>
          <input id="q-suburb" name="suburb" autoComplete="address-level2" required value={f.suburb} onChange={set('suburb')} aria-invalid={!!errors.suburb} aria-describedby={errors.suburb ? 'e-suburb' : 'h-suburb'} className={field} />
          {errors.suburb ? <p id="e-suburb" className="mt-1.5 text-[14px] text-red-700">{errors.suburb}</p> : <p id="h-suburb" className="mt-1.5 text-[14px] text-ink/55">e.g. Bellville, Parow, Mitchells Plain</p>}
        </div>
        <div>
          <label htmlFor="q-service" className={label}>
            What do you need?
          </label>
          <select id="q-service" name="service" value={f.service} onChange={set('service')} className={field}>
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="q-message" className={label}>
            Details <span className="normal-case tracking-normal text-ink/50">(optional)</span>
          </label>
          <textarea id="q-message" name="message" rows={4} value={f.message} onChange={set('message')} aria-describedby="h-message" className={`${field} resize-y`} />
          <p id="h-message" className="mt-1.5 text-[14px] text-ink/55">Rough length or height, colour, gate size, anything else we should know.</p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="submit" className="caps inline-flex min-h-12 items-center gap-3 bg-blue px-6 text-white transition-colors hover:bg-ink">
          <IconWhatsApp className="size-4" /> Send on WhatsApp
        </button>
        <button type="button" onClick={send('email')} className="caps inline-flex min-h-12 items-center gap-3 border border-ink/25 px-6 transition-colors hover:bg-ink hover:text-white">
          <IconMail className="size-4" /> Send by email
        </button>
      </div>
      <p role="status" className="mt-4 text-[15px] text-ink/70">
        {sent === 'whatsapp' && 'WhatsApp should have opened with your message. Press send there to reach us.'}
        {sent === 'email' && 'Your email app should have opened with your message. Press send there to reach us.'}
      </p>
    </form>
  );
}

export function Contact() {
  const ways = [
    {icon: <IconPhone className="size-6" />, label: 'Call', value: business.phoneDisplay, href: tel},
    {icon: <IconWhatsApp className="size-6" />, label: 'WhatsApp', value: business.phoneDisplay, href: whatsapp(), ext: true},
    {icon: <IconMail className="size-6" />, label: 'Email', value: business.email, href: `mailto:${business.email}`},
    {icon: <IconPin className="size-6" />, label: 'Visit', value: `${business.street}, ${business.suburb}, ${business.postcode}`, href: business.mapsUrl, ext: true},
    {icon: <IconFacebook className="size-6" />, label: 'Facebook', value: 'Elrhon fencing', href: business.facebook, ext: true},
  ];
  return (
    <>
      <PageHero
        photo="sliding-gate-western-cape"
        eyebrow="Contact Elrhon Fencing · Free quotations"
        lines={['Get a', 'Free quote']}
        intro="Call, WhatsApp or send the form below. We'll arrange a site visit, measure up and give you a free written quotation."
        crumbs={[
          {name: 'Home', path: '/'},
          {name: 'Contact', path: '/contact/'},
        ]}
      />

      <section className="bg-ink py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead dark eyebrow="Talk to Alfonso" lines={['Contact', 'Us today']} />
            <ul className="mt-10 border-t border-white/15">
              {ways.map((w) => (
                <li key={w.label} className="border-b border-white/15" data-reveal>
                  <a href={w.href} {...(w.ext ? {target: '_blank', rel: 'noopener'} : {})} className="group flex items-center gap-5 py-5">
                    <span className="flex size-12 shrink-0 items-center justify-center bg-navy text-sky transition-colors group-hover:bg-blue group-hover:text-white">{w.icon}</span>
                    <span className="min-w-0">
                      <span className="caps block text-white/50">{w.label}</span>
                      <span className="block font-display text-[22px] font-semibold tracking-[0.02em] break-words group-hover:text-sky">{w.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-white/65" data-reveal>
              {business.name}, {business.street}, {business.suburb}, {business.city}, {business.postcode}, {business.region}. Serving Cape Town and surrounding areas.
            </p>
            <div className="mt-10" data-reveal>
              <h3 className="caps text-sky">Opening hours</h3>
              <div className="mt-4 max-w-sm">
                <HoursList />
              </div>
            </div>
            <RatingBadge className="mt-10" />
          </div>
          <div id="quote" className="scroll-mt-24 lg:col-span-7">
            <QuoteForm />
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 text-ink md:py-32">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead eyebrow="Before you call" lines={['Good to', 'Know.']} />
          </div>
          <div className="md:col-span-7">
            <FaqList faqs={contactFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
