import { useEffect, useRef } from 'react';
import { gsap, MOTION_OK } from '../lib/gsap';
import { ledger, skills } from '../data/content';

export default function Credentials() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(el);
      const reveal = (sel: string, trigger: string, stagger: number) =>
        gsap.from(q(sel), { opacity: 0, y: 28, duration: 1, ease: 'power3.out', stagger, scrollTrigger: { trigger: q(trigger)[0], start: 'top 82%' } });
      reveal('.h-ledger', '.h-ledger', 0);
      reveal('.ledger-row', '.ledger', 0.08);
      reveal('.h-skills', '.h-skills', 0);
      reveal('.skill-col', '.skills', 0.12);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} data-nav-theme="light" aria-label="Exposures, events and skills" className="grain bg-ivory px-6 pb-[18vh] pt-[14vh] text-ink md:px-14">
      <div className="mx-auto max-w-[1280px]">
        <header className="h-ledger mb-10 flex items-end justify-between gap-6">
          <h2 className="display text-[clamp(2rem,5vw,4.2rem)] font-light leading-none text-maroon">Exposures &amp; Events Attended</h2>
          <p className="mono hidden pb-2 text-[12px] uppercase text-maroon/80 md:block">03 — Archive</p>
        </header>
        <ol className="ledger border-b border-maroon/30">
          {ledger.map((e, i) => (
            <li key={i} className="ledger-row border-t border-maroon/30">
              <div className="row-inner grid grid-cols-[3.2rem_1fr] gap-x-4 gap-y-1 py-5 md:grid-cols-[4rem_6rem_1.1fr_1.5fr] md:items-baseline md:py-6">
                <span className="mono text-[12px] text-maroon/80">{String(i + 1).padStart(2, '0')}</span>
                <span className="mono text-[13px]">{e.year}</span>
                <span className="display col-start-2 text-xl md:col-start-auto md:text-2xl">{e.event}</span>
                <span className="col-start-2 text-[14px] leading-6 text-ink/75 md:col-start-auto">{e.context}</span>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="h-skills mt-[16vh] mb-10 display text-[clamp(2rem,5vw,4.2rem)] font-light leading-none text-maroon">Skill Set</h2>
        <div className="skills grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => (
            <div key={s.title} className="skill-col border-maroon/30 pr-8 sm:pl-6 lg:border-l">
              <p className="mono text-[12px] text-maroon/80">0{i + 1} /</p>
              <h3 className="display mt-2 text-2xl leading-tight text-maroon">{s.title}</h3>
              <ul className="mt-6 space-y-2 text-[15px]">
                {s.items.map((it) => (
                  <li key={it}><span className="link-u cursor-default py-1">{it}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
