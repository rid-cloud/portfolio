import { useEffect, useRef } from 'react';
import { gsap, MOTION_OK, FINE_POINTER } from '../lib/gsap';
import { about } from '../data/content';

const TIP = 20.9; // match head top, as % of the match box height (viewBox 100×460 → y=96)

const WISPS = [
  'M100 300 C 52 250, 150 214, 104 160 S 56 96, 112 44 S 92 -20, 128 -70',
  'M96 300 C 150 262, 60 220, 112 176 S 160 110, 98 62 S 70 6, 106 -56',
  'M104 300 C 70 270, 128 236, 92 190 S 110 120, 150 82 S 120 20, 84 -44',
];

export default function About() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = section.current!;
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(el);
      const flame = q('.flame');
      gsap.set(flame, { transformOrigin: '50% 100%' });
      gsap.set(q('.wisp'), { opacity: 0, transformOrigin: '50% 100%', y: 40, scaleX: 0.35, scaleY: 0.2 });
      gsap.set(q('.ember'), { opacity: 0, scale: 0.6 });
      gsap.set(q('.char'), { opacity: 0 });
      gsap.set(q('.cover'), { scale: 0, opacity: 1 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'about', trigger: el, start: 'top top', end: '+=260%', pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (self) => { el.dataset.navTheme = self.progress > 0.8 ? 'light' : 'dark'; },
        },
      });
      tl.to({}, { duration: 3.5 }) // read
        // breath: flame bends sharply, then dies
        .to(flame, { rotation: -34, skewX: -18, scaleY: 0.7, duration: 0.7, ease: 'power2.in' }, 3.5)
        .to(flame, { opacity: 0, scaleX: 0.2, scaleY: 0.2, x: -26, duration: 0.45, ease: 'power2.out' }, 4.2)
        .to(q('.glow, .spill'), { opacity: 0, duration: 0.9, ease: 'power2.out' }, 4.1)
        // ember glows, cools to ash
        .to(q('.ember'), { opacity: 1, scale: 1, duration: 0.3 }, 4.3)
        .to(q('.char'), { opacity: 1, duration: 1.3 }, 4.7)
        .to(q('.ember'), { opacity: 0, duration: 1.2 }, 5.2)
        // smoke curls up
        .to(q('.wisp'), { opacity: 0.85, y: -70, scaleX: 1.1, scaleY: 1.25, stagger: 0.3, duration: 1.6, ease: 'power1.out' }, 4.9)
        .to(q('.copy'), { opacity: 0, y: -24, duration: 1, ease: 'power1.in' }, 5.9)
        .to(q('.cover'), { scale: () => (Math.hypot(window.innerWidth, window.innerHeight) * 2.6) / 160, duration: 2.5, ease: 'power2.in' }, 6)
        .to(q('.wisp'), { opacity: 0, duration: 0.8 }, 7.6)
        .to(el, { backgroundColor: '#F4ECE0', duration: 0.01 }, 8.5)
        .to(q('.match-wrap'), { opacity: 0, duration: 0.01 }, 8.5)
        .to({}, { duration: 0.2 }, 8.5);
    });

    // gentle pointer response — desktop only
    mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
      const tilt = el.querySelector('.tilt') as HTMLElement;
      gsap.set(tilt, { transformOrigin: '50% 100%' });
      const rot = gsap.quickTo(tilt, 'rotation', { duration: 1.1, ease: 'power3' });
      const move = (e: PointerEvent) => rot(gsap.utils.clamp(-7, 7, (e.clientX / window.innerWidth - 0.5) * 14));
      el.addEventListener('pointermove', move);
      return () => el.removeEventListener('pointermove', move);
    });

    // reduced motion: static, calm, nothing hidden
    mm.add('(prefers-reduced-motion: reduce)', () => {
      el.dataset.navTheme = 'dark';
    });

    return () => mm.revert();
  }, []);

  return (
    <div id="about">
      <section
        ref={section}
        data-nav-theme="dark"
        aria-labelledby="about-h"
        className="relative flex h-[100svh] min-h-[560px] items-center overflow-hidden bg-plum px-6 text-ivory md:px-14"
      >
        <div className="grid w-full grid-cols-[92px_1fr] items-center gap-6 md:grid-cols-[minmax(260px,38%)_1fr] md:gap-16">
          {/* left — lit match */}
          <div className="tilt flex justify-center">
            <div className="match-wrap relative" style={{ height: 'min(74svh, 620px)', aspectRatio: '100 / 460' }}>
              <div className="glow glow-flick pointer-events-none absolute left-1/2 aspect-square w-[900%] -translate-x-1/2 -translate-y-1/2" style={{ top: `${TIP - 9}%`, background: 'radial-gradient(circle closest-side, rgba(240,198,25,0.30), rgba(236,94,68,0.12) 45%, rgba(23,11,14,0) 100%)' }} aria-hidden />
              <svg viewBox="0 0 100 460" className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label="A lit wooden matchstick">
                <defs>
                  <linearGradient id="wood" x1="0" x2="1"><stop offset="0" stopColor="#B98A55" /><stop offset=".45" stopColor="#E6C48F" /><stop offset="1" stopColor="#A87A48" /></linearGradient>
                </defs>
                <rect x="42" y="104" width="16" height="352" rx="2" fill="url(#wood)" />
                {[140, 190, 250, 300, 360, 410].map((y, i) => <line key={y} x1={45 + (i % 3) * 3} x2={45 + (i % 3) * 3} y1={y} y2={y + 26} stroke="#8A5E31" strokeOpacity=".45" strokeWidth=".8" />)}
                <ellipse cx="50" cy="104" rx="14.5" ry="17" fill="#EC5E44" />
                <ellipse className="char" cx="50" cy="104" rx="14.5" ry="17" fill="#241617" />
                <ellipse cx="45" cy="98" rx="4" ry="6" fill="#fff" opacity=".18" />
              </svg>
              <div className="ember pointer-events-none absolute left-1/2 h-[4.2%] w-[28%] -translate-x-1/2 rounded-full" style={{ top: `${TIP - 1.5}%`, background: '#EC5E44', boxShadow: '0 0 22px 8px rgba(236,94,68,0.75)' }} aria-hidden />
              {/* flame */}
              <div className="flame absolute left-[19%] w-[62%]" style={{ bottom: `${100 - (TIP + 3.2)}%`, aspectRatio: '60 / 100' }} aria-hidden>
                <svg viewBox="0 0 60 100" className="h-full w-full overflow-visible">
                  <path className="fl fl-a" fill="#EC5E44" d="M30 0 C 38 24, 56 40, 56 66 C 56 88, 44 100, 30 100 C 16 100, 4 88, 4 66 C 4 40, 22 24, 30 0 Z" />
                  <path className="fl fl-b" fill="#F0C619" d="M30 26 C 36 42, 47 52, 47 70 C 47 88, 39 98, 30 98 C 21 98, 13 88, 13 70 C 13 52, 24 42, 30 26 Z" />
                  <path className="fl fl-c" fill="#FFF1B8" d="M30 56 C 34 64, 40 70, 40 80 C 40 92, 35 98, 30 98 C 25 98, 20 92, 20 80 C 20 70, 26 64, 30 56 Z" />
                </svg>
                <div className="shimmer absolute -top-[18%] left-[20%] h-[30%] w-[60%] rounded-full blur-md" style={{ background: 'rgba(255,225,150,0.35)' }} />
              </div>
              {/* smoke, rooted at the tip */}
              <svg viewBox="0 0 200 320" className="pointer-events-none absolute left-1/2 w-[260%] -translate-x-1/2 overflow-visible" style={{ top: `${TIP}%`, transform: 'translate(-50%,-100%)' }} aria-hidden>
                {WISPS.map((d, i) => (
                  <g key={i} className="wisp">
                    <path className="sway" style={{ animationDuration: `${4 + i}s` }} d={d} fill="none" stroke={['#E7DCCB', '#F4ECE0', '#D9CDBA'][i]} strokeWidth={[26, 34, 20][i]} strokeLinecap="round" />
                  </g>
                ))}
              </svg>
              <div className="cover pointer-events-none absolute left-1/2 z-30 h-40 w-40 rounded-full bg-ivory" style={{ top: `calc(${TIP}% - 80px)`, marginLeft: -80, willChange: 'transform' }} aria-hidden />
            </div>
          </div>

          {/* warm light cast on the text */}
          <div className="spill glow-flick pointer-events-none absolute inset-0" aria-hidden style={{ background: 'radial-gradient(55% 60% at 22% 36%, rgba(240,198,25,0.12), rgba(23,11,14,0) 70%)' }} />

          {/* right — about */}
          <div className="copy relative z-10 max-w-2xl">
            <p className="mono mb-5 text-[12px] uppercase text-marigold">02 — About Me</p>
            <h2 id="about-h" className="display text-[clamp(2rem,5.4vw,4.6rem)] font-light leading-[1.02]">{about.headline}</h2>
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-ivory/85 md:mt-9 md:text-[17px] md:leading-8">
              {about.paragraphs.map((p, i) => <p key={i} className={i > 0 ? 'max-sm:hidden' : ''}>{p}</p>)}
            </div>
            <dl className="mono mt-7 grid gap-x-8 gap-y-2 border-t border-ivory/20 pt-5 text-[12px] md:mt-10 md:grid-cols-3">
              {about.meta.map(([k, v]) => (
                <div key={k}><dt className="uppercase text-marigold">{k}</dt><dd className="mt-1 text-ivory/90">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
