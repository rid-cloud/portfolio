import { useCallback, useEffect, useRef, useState } from 'react';
import { scrollToAnchor, startScroll, stopScroll } from '../lib/scroll';
import { site } from '../data/content';

type Id = 'about' | 'projects' | 'contact';
const LINKS: [Id, string][] = [['about', 'About Me'], ['projects', 'Projects'], ['contact', 'Contact']];

export default function Navbar() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [active, setActive] = useState<Id | null>(null);
  const [open, setOpen] = useState(false);
  const raf = useRef(0);

  const measure = useCallback(() => {
    const probe = 36;
    let next: 'dark' | 'light' = 'dark';
    document.querySelectorAll<HTMLElement>('[data-nav-theme]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) next = (el.dataset.navTheme as 'dark' | 'light') ?? 'dark';
    });
    setTheme((t) => (t === next ? t : next));
    let cur: Id | null = null;
    for (const [id] of LINKS) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) cur = id;
    }
    setActive((a) => (a === cur ? a : cur));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('load', onScroll);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('load', onScroll);
    };
  }, [measure]);

  useEffect(() => {
    if (open) stopScroll(); else startScroll();
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('keydown', esc);
      startScroll();
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id: Id | 'top') => {
    setOpen(false);
    window.setTimeout(() => scrollToAnchor(id), open ? 60 : 0);
  };

  const ink = open || theme === 'dark' ? 'text-ivory' : 'text-maroon';
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${ink}`}
        style={{ background: !open && theme === 'dark' ? 'linear-gradient(to bottom, rgba(23,11,14,0.6), rgba(23,11,14,0))' : 'transparent' }}
      >
        <nav aria-label="Primary" className="flex h-[72px] items-center justify-between px-6 md:px-14">
          <button onClick={() => go('top')} aria-label="Back to top" className="display text-2xl font-semibold tracking-tight min-h-11 min-w-11 text-left">
            {site.monogram}<span className="text-vermilion">.</span>
          </button>
          <ul className="hidden items-center gap-10 md:flex">
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  data-active={active === id}
                  onClick={(e) => { e.preventDefault(); go(id); }}
                  className="link-u mono py-3 text-[13px] uppercase"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button
            className="mono min-h-11 min-w-11 text-[13px] uppercase md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </nav>
      </header>
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className="fixed inset-0 z-40 flex flex-col justify-center bg-plum px-8 text-ivory transition-[clip-path] duration-700 md:hidden"
        style={{ clipPath: open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)', transitionTimingFunction: 'cubic-bezier(.22,.8,.2,1)', visibility: open ? 'visible' : 'hidden' }}
      >
        <ul className="space-y-2">
          {LINKS.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }} className="display flex min-h-14 items-baseline gap-4 text-5xl">
                <span className="mono text-xs text-marigold">0{i + 1}</span>{label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
