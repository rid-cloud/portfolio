import { useEffect, useRef, useState } from 'react';
import { gsap, MOTION_OK, FINE_POINTER } from '../lib/gsap';
import { scrollToAnchor } from '../lib/scroll';
import { asset } from '../lib/asset';
import { site } from '../data/content';

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
      const cleanups: (() => void)[] = [];
      el.querySelectorAll<HTMLElement>('.magnet').forEach((m) => {
        const x = gsap.quickTo(m, 'x', { duration: 0.6, ease: 'power3' });
        const y = gsap.quickTo(m, 'y', { duration: 0.6, ease: 'power3' });
        const move = (e: PointerEvent) => {
          const r = m.getBoundingClientRect();
          x((e.clientX - (r.left + r.width / 2)) * 0.22);
          y((e.clientY - (r.top + r.height / 2)) * 0.3);
        };
        const leave = () => { x(0); y(0); };
        m.addEventListener('pointermove', move);
        m.addEventListener('pointerleave', leave);
        cleanups.push(() => { m.removeEventListener('pointermove', move); m.removeEventListener('pointerleave', leave); });
      });
      return () => cleanups.forEach((c) => c());
    });
    mm.add(MOTION_OK, () => {
      gsap.from(el.querySelectorAll('.rise'), { opacity: 0, y: 30, duration: 1.1, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 70%' } });
    });
    return () => { mm.revert(); window.clearTimeout(timer.current); };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const t = document.createElement('textarea');
      t.value = site.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const ext = 'link-u magnet mono inline-flex min-h-11 items-center gap-2 text-[13px] uppercase text-ivory hover:text-marigold';
  return (
    <section id="contact" ref={root} data-nav-theme="dark" aria-labelledby="contact-h" className="bg-maroon px-6 pb-8 pt-[14vh] text-ivory md:px-14">
      <div className="mx-auto max-w-[1180px]">
        {/* burnt-match hairline */}
        <svg viewBox="0 0 1000 14" preserveAspectRatio="none" className="rise mb-14 h-3.5 w-full" aria-hidden>
          <line x1="40" y1="7" x2="1000" y2="7" stroke="#F4ECE0" strokeOpacity=".35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="rise -mt-[4.4rem] mb-14 flex items-center" aria-hidden>
          <span className="block h-[5px] w-[5px] rounded-full bg-vermilion" />
          <span className="block h-[9px] w-[14px] rounded-[40%] bg-[#241617]" />
          <span className="block h-px w-14 bg-ivory/60" />
        </div>

        <p className="mono rise mb-6 text-[12px] uppercase text-marigold">05 — Contact</p>
        <h2 id="contact-h" className="display rise max-w-4xl text-[clamp(1.8rem,4.4vw,3.8rem)] font-light leading-[1.1]">{site.closingLine}</h2>

        <div className="rise mt-14 flex flex-wrap items-center gap-x-10 gap-y-4">
          <button
            onClick={copy}
            aria-live="polite"
            className={`mono magnet inline-flex min-h-12 items-center gap-3 border px-5 text-[13px] uppercase transition-colors duration-300 ${copied ? 'border-marigold bg-marigold text-plum' : 'border-ivory/50 hover:border-marigold hover:text-marigold'}`}
          >
            {copied ? 'Copied ✓' : 'Copy Email'}
          </button>
          <span className="mono text-[13px] text-ivory/80">{site.email}</span>
        </div>

        <ul className="rise mt-6 flex flex-wrap gap-x-10 gap-y-2">
          <li><a className={ext} href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          <li><a className={ext} href={asset(site.resumePdf)} target="_blank" rel="noopener noreferrer">Resume (PDF) ↗</a></li>
        </ul>

        <footer className="mono mt-[14vh] flex items-center justify-between border-t border-ivory/20 pt-5 text-[12px] text-ivory/80">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <button onClick={() => scrollToAnchor('top')} className="link-u min-h-11 uppercase">Back to top ↑</button>
        </footer>
      </div>
    </section>
  );
}
