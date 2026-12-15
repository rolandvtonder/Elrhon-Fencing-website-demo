import {IconArrow} from '../components/Icons';
import {Container} from '../components/Sections';
import {u} from '../lib/url';

export function NotFound() {
  return (
    <section className="flex min-h-svh items-center bg-ink py-32">
      <Container>
        <p className="caps text-sky">404 · Page not found</p>
        <h1 className="display mt-4 text-[clamp(64px,10vw,170px)]">
          <span className="block">No way</span>
          <span className="it block pl-[0.9em] text-sky">Through.</span>
        </h1>
        <p className="mt-8 max-w-md text-white/75">This page doesn't exist, but the gate's open over here:</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={u('/')} className="caps inline-flex min-h-12 items-center gap-3 bg-white px-6 text-ink hover:bg-sky">
            Home <IconArrow className="size-4" />
          </a>
          <a href={u('/services/')} className="caps inline-flex min-h-12 items-center gap-3 border border-white/30 px-6 hover:bg-white/10">
            Services
          </a>
          <a href={u('/contact/')} className="caps inline-flex min-h-12 items-center gap-3 border border-white/30 px-6 hover:bg-white/10">
            Contact
          </a>
        </div>
      </Container>
    </section>
  );
}
