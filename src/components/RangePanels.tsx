import {useEffect, useRef, useState} from 'react';
import {Img} from './Img';
import {u} from '../lib/url';

const panels = [
  {href: '/services/clearview-fencing/', name: ['Clearview', 'Fencing'], photo: 'clearview-fence-anti-climb-garden', specs: [['Mesh', 'Anti-climb, anti-cut'], ['Best for', 'Homes, schools, sites']]},
  {href: '/services/palisade-fencing/', name: ['Palisade', 'Fencing'], photo: 'palisade-fence-triple-spike', specs: [['Finish', 'Galvanised or coated'], ['Best for', 'Long, tough boundaries']]},
  {href: '/services/sliding-swing-gates/', name: ['Gates &', 'Automation'], photo: 'sliding-gate-paved-driveway', specs: [['Gates', 'Sliding, swing, pedestrian'], ['Motors', 'Remotes & anti-theft cages']]},
];

/**
 * The range: three tall panels slide in from the right one after another,
 * the way the reference brings in its fleet. Each panel is a service with
 * its own photo and a short spec sheet.
 */
export function RangePanels() {
  const root = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), {threshold: 0.2});
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="grid h-svh min-h-[640px] grid-cols-3 gap-[3px] overflow-hidden max-md:h-auto max-md:grid-cols-1">
      {panels.map((b, i) => (
        <a
          key={b.href}
          href={u(b.href)}
          className={`group relative block overflow-hidden bg-navy transition-transform duration-[1100ms] ease-wipe max-md:h-[82svh] ${shown ? 'translate-x-0' : 'translate-x-[calc(100%_+_100vw)]'}`}
          style={{transitionDelay: `${0.12 + i * 0.16}s`}}
        >
          <Img slug={b.photo} sizes="(max-width: 767px) 100vw, 34vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.05]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_18_38/0.7),transparent_40%,transparent_60%,rgb(10_18_38/0.75))]" />
          <div className="relative flex h-full flex-col justify-between p-7 pt-24 md:p-9 md:pt-28">
            <div>
              <span className="caps text-sky">0{i + 1}</span>
              <h3 className="display mt-3 text-[clamp(44px,4.2vw,74px)] text-white">
                <span className="block">{b.name[0]}</span>{' '}
                <span className="it block">{b.name[1]}</span>
              </h3>
            </div>
            <div>
              <dl className={`space-y-3 transition-opacity delay-[1400ms] duration-700 ${shown ? 'opacity-100' : 'opacity-0'}`}>
                {b.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt className="caps text-white/60">{k}</dt>
                    <dd className="font-display text-[19px] font-medium tracking-[0.04em] text-white uppercase">{v}</dd>
                  </div>
                ))}
              </dl>
              <span className="caps mt-6 inline-flex items-center gap-3 border-b border-white/40 pb-1 text-white transition-colors group-hover:border-sky group-hover:text-sky">
                Explore <span aria-hidden>→</span>
              </span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
