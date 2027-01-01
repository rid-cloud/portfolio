import { useEffect, useRef, useState } from 'react';
import { gsap, MOTION_OK } from '../lib/gsap';
import { projects, type Project } from '../data/projects';
import { asset } from '../lib/asset';

const V = [
  { bg: '#EC5E44', ray: '#F0C619', sun: '#F4ECE0', head: '#170B0E' },
  { bg: '#F0C619', ray: '#EC5E44', sun: '#170B0E', head: '#F4ECE0' },
  { bg: '#4A1725', ray: '#EC5E44', sun: '#F0C619', head: '#F4ECE0' },
  { bg: '#F4ECE0', ray: '#F0C619', sun: '#EC5E44', head: '#4A1725' },
];

/** Pop-art cover used whenever a project image is missing: sunburst, sun, a fan of matches. */
function CoverArt({ i }: { i: number }) {
  const c = V[i % V.length];
  const rays = Array.from({ length: 14 }, (_, k) => {
    const a0 = Math.PI + (k / 14) * Math.PI;
    const a1 = Math.PI + ((k + 0.5) / 14) * Math.PI;
    const R = 520;
    return `M200 240 L${(200 + Math.cos(a0) * R).toFixed(1)} ${(240 + Math.sin(a0) * R).toFixed(1)} L${(200 + Math.cos(a1) * R).toFixed(1)} ${(240 + Math.sin(a1) * R).toFixed(1)}Z`;
  });
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="thumb absolute inset-0 h-full w-full" aria-hidden>
      <rect width="400" height="300" fill={c.bg} />
      {rays.map((d, k) => <path key={k} d={d} fill={c.ray} />)}
      <circle cx="200" cy="240" r="74" fill={c.bg} />
      <circle cx="200" cy="240" r="52" fill={c.sun} />
      {Array.from({ length: 9 }, (_, k) => {
        const rot = (k - 4) * 9;
        return (
          <g key={k} transform={`rotate(${rot} 200 300)`}>
            <rect x="196" y="196" width="8" height="104" fill="#E8C998" />
            <circle cx="200" cy="196" r="8" fill={c.head === '#170B0E' ? '#EC5E44' : c.head} stroke="#170B0E" strokeWidth="1.5" />
          </g>
        );
      })}
      <rect y="276" width="400" height="24" fill="#170B0E" />
    </svg>
  );
}

function Cover({ p, i }: { p: Project; i: number }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="relative aspect-[6.7/4] object-contain-hidden border-[3px] border-plum bg-plum" style={{ boxShadow: '6px 7px 0 #170B0E' }}>
      <CoverArt i={i} />
      <img
        src={asset(p.cover)}
        alt={ok ? `${p.title} cover` : ''}
        loading="lazy"
        onLoad={() => setOk(true)}
        onError={() => setOk(false)}
        className={`thumb absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ok ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}

function Stamp({ n, color }: { n: string; color: string }) {
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden style={{ color }}>
      <defs><path id={`ring-${n}`} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
      <circle cx="60" cy="60" r="57" fill="#933950" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
      <text fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="2.5" fill="currentColor">
        <textPath href={`#ring-${n}`}>EDITION · NO. · EDITION · NO. ·</textPath>
      </text>
      <text x="60" y="73" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="38" fontWeight="600" fill="#e9910d">{n}</text>
    </svg>
  );
}

export default function ProjectsShowcase() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(el);
      const items = q('.item');
      items.forEach((li, i) => {
        const fan = li.querySelector('.fan');
        const away = li.querySelector('.away');
        const dim = li.querySelector('.dim');
        const dir = i % 2 ? 1 : -1;
        // 1 · fans in from the side as it arrives
        gsap.fromTo(fan, { rotation: dir * 5, xPercent: dir * 7, yPercent: 6 }, {
          rotation: 0, xPercent: 0, yPercent: 0, ease: 'none',
          scrollTrigger: { trigger: li, start: 'top 105%', end: 'top 50%', scrub: 0.6 },
        });
        // 2 · when the next edition arrives, this one tucks back and darkens
        const next = items[i + 1];
        if (next) {
          gsap.to(away, { scale: 0.93, rotation: -dir * 2.2, y: -14, ease: 'none', scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 25%', scrub: 0.6 } });
          gsap.to(dim, { opacity: 0.6, ease: 'none', scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 25%', scrub: 0.6 } });
        }
      });
      gsap.from(q('.h-work'), { opacity: 0, y: 30, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 75%' } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="projects" data-nav-theme="dark" aria-labelledby="work-h" className="grain-dark striker scroll-mt-24 px-4 pb-[16vh] pt-28 text-plum md:px-14">
  <div className="mx-auto max-w-[1180px]">
    <header className="h-work mb-[8vh] flex flex-wrap items-end justify-between gap-6 px-2 pt-2">
      <h2 id="work-h" className="display text-[clamp(2.4rem,7vw,6.4rem)] font-light leading-[1.02] text-marigold">
        Selected Work<span className="text-vermilion">,</span><br />
        <span className="italic text-marigold">four editions</span>
      </h2>
      <p className="mono max-w-[16rem] pb-2 text-[12px] uppercase text-ivory">Each one a box. Strike a case study.</p>
    </header>

        <ol>
          {projects.map((p, i) => (
            <li key={p.index} className="item sticky" style={{ top: `calc(84px + ${i * 14}px)`, zIndex: i + 1, marginBottom: i < projects.length - 1 ? '26vh' : 0 }}>
              <div className="fan">
                <div className="away relative" style={{ transformOrigin: '50% 0%' }}>
                  <article
                    className="card relative grid overflow-visible md:min-h-[58vh] md:grid-cols-[3.4rem_minmax(0,1fr)_minmax(0,1.05fr)]"
                    style={{ background: p.stock, color: p.ink, ['--r' as string]: `${p.rotate}deg` }}
                  >
                    {/* spine */}
                    <div className="striker mono flex items-center justify-between gap-4 px-4 py-2.5 text-[11px] uppercase text-marigold md:flex-col md:px-0 md:py-6 md:[writing-mode:vertical-rl] md:rotate-180">
                      <span>Edition {p.index}/05</span>
                      <span className="text-#ivory/85">{p.year} · {p.role}</span>
                    </div>

                    <div className="flex flex-col justify-between gap-8 p-6 md:p-10">
                      <div>
                        <h3 className="display text-[clamp(2.1rem,4.4vw,4rem)] font-medium leading-[0.95]">{p.title}</h3>
                        <p className="mt-5 max-w-sm text-[16px] leading-7" style={{ opacity: 0.92 }}>{p.summary}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
                        <a
                          href={asset(p.pdf)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mono inline-flex min-h-12 items-center gap-3 border-2 px-5 text-[12px] font-medium uppercase transition-colors duration-300"
                          style={p.ink === '#F4ECE0' ? { background: '#F0C619', color: '#170B0E', borderColor: '#F0C619' } : { background: '#170B0E', color: '#F4ECE0', borderColor: '#170B0E' }}
                        >
                          View Case Study (PDF) <span className="arrow" aria-hidden>→</span>
                        </a>
                        <a href={p.prototype} target="_blank" rel="noopener noreferrer" className="link-u mono inline-flex min-h-11 items-center text-[12px] font-medium uppercase">
                           Prototype ↗
                        </a>
                      </div>
                    </div>

                    <div className="relative px-6 pb-8 md:px-0 md:py-10 md:pr-8">
                      <div className="md:-mr-12 md:rotate-[2.2deg]"><Cover p={p} i={i} /></div>
                      <div className="absolute -top-2 right-3 rotate-12 md:-left-10 md:right-auto md:top-4"><Stamp n={p.index} color={p.stock === '#EC5E44' ? '#F0C619' : '#EC5E44'} /></div>
                    </div>

                    <div className="dim pointer-events-none absolute inset-0 bg-#F4ECE0" aria-hidden />
                  </article>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
