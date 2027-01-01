import { useEffect, useRef, useState } from 'react';
import { gsap, MOTION_OK } from '../lib/gsap';
import { asset } from '../lib/asset';

const LAYERS = {
  bg: 'assets/layers/damask-bg.svg',
  tray: 'assets/layers/Matchbox-plain.png',
  sleeve: 'assets/layers/Matchbox-sleeve.png',
  stick: 'assets/layers/Matchstick.png',
} as const;

type Key = keyof typeof LAYERS;

const CHOREO = {
  boxOrigin: '50% 72%',
  tiltDeg: -14, // counter-clockwise: top tilts LEFT
  trayStartY: 10,
  trayEndY: 0,
  stickHeight: '38%',
  start: { left: '84.5%', top: '20.5%', rot: 0 }, // tucked flush with the other 9 sticks
  rise: { left: '84.5%', top: '10.5%', rot: 0 }, // rises smoothly with tray
  lift: { left: '95%', top: '-4%', rot: -42 }, // clears top rim of tray smoothly
  arc: { left: '112%', top: '14%', rot: -134 }, // continuous swing to top-right
  strikeTop: { left: '95%', top: '44%', rot: -140 }, // meets upper-right striker edge
  strikeBot: { left: '100%', top: '65%', rot: -134 }, // scrapes down right outer edge
};

const PALETTE = ['#FFF3B0', '#F0C619', '#EC5E44', '#F4ECE0', '#F0C619'];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [missing, setMissing] = useState<Partial<Record<Key, boolean>>>({});

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(el);
      const stage = el.querySelector<HTMLElement>('.stage');
      const tip = el.querySelector<HTMLElement>('.stick-tip');
      const canvas = el.querySelector<HTMLCanvasElement>('canvas');
      const c = canvas?.getContext('2d');
      const flash = q('.flash')[0] as HTMLElement | undefined;
      if (!stage || !canvas || !c || !flash) return;

      // Always read the exact live screen position of the red matchstick head
      const getTipOrigin = () => {
        const sr = stage.getBoundingClientRect();
        const k = Math.max(0.65, sr.height / 740);
        if (tip) {
          const tr = tip.getBoundingClientRect();
          if (tr.left || tr.top) {
            return { x: tr.left + tr.width / 2, y: tr.top + tr.height / 2, k };
          }
        }
        return { x: sr.left + 0.99 * sr.width, y: sr.top + 0.62 * sr.height, k };
      };

      const parts = Array.from({ length: 48 }, (_, i) => ({
        a: (i / 48) * Math.PI * 2 + (i % 3) * 0.11,
        v: 85 + ((i * 37) % 190),
        r: 3 + ((i * 7) % 7),
        col: PALETTE[i % PALETTE.length],
        ray: i % 3 === 0,
      }));

      const prog = { p: 0 };

      const syncFlashToTip = () => {
        const { x, y } = getTipOrigin();
        const D = Math.hypot(window.innerWidth, window.innerHeight) * 2.6;
        gsap.set(flash, { width: D, height: D, left: x - D / 2, top: y - D / 2 });
      };

      const draw = () => {
        const { x, y, k } = getTipOrigin();
        c.clearRect(0, 0, window.innerWidth, window.innerHeight);
        const p = prog.p;
        if (p <= 0 || p >= 1) return;

        const e = 1 - Math.pow(1 - p, 3);

        // Hot starburst right on the matchstick red tip
        if (p < 0.65) {
          const burst = Math.sin((p / 0.65) * Math.PI);
          const outerR = burst * 78 * k;
          const innerR = burst * 38 * k;

          c.fillStyle = '#F0C619';
          c.beginPath();
          for (let i = 0; i < 24; i++) {
            const rr = i % 2 ? outerR * 0.44 : outerR;
            const ang = (i / 24) * Math.PI * 2;
            c.lineTo(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr);
          }
          c.closePath();
          c.fill();

          c.fillStyle = '#FFF3B0';
          c.beginPath();
          c.arc(x, y, innerR * 0.55, 0, Math.PI * 2);
          c.fill();
        }

        // Flying pop-art sparks and streaks bursting off the tip
        for (const s of parts) {
          const d = s.v * e * k;
          const size = s.r * (1 - p * 0.85) * k * 1.7;
          c.save();
          c.translate(x + Math.cos(s.a) * d, y + Math.sin(s.a) * d + 34 * p * p * k);
          c.rotate(s.a);
          c.fillStyle = s.col;
          c.globalAlpha = Math.max(0, 1 - p * p);
          if (s.ray) {
            c.fillRect(-size * 2.6, -1, size * 5.2, 2);
          } else {
            c.beginPath();
            c.moveTo(0, -size);
            c.lineTo(size * 0.72, 0);
            c.lineTo(0, size);
            c.lineTo(-size * 0.72, 0);
            c.closePath();
            c.fill();
          }
          c.restore();
        }
      };

      const place = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        syncFlashToTip();
        draw();
      };

      // Resting state: 10th stick clipped cleanly at the top border of the sleeve
      gsap.set(q('.box'), { transformOrigin: CHOREO.boxOrigin, rotation: 0 });
      gsap.set(q('.l-tray'), { yPercent: CHOREO.trayStartY });
      gsap.set(q('.l-stick'), {
        transformOrigin: '0px 8%',
        left: CHOREO.start.left,
        top: CHOREO.start.top,
        rotation: CHOREO.start.rot,
      });
      gsap.set(q('.l-stick-img'), { clipPath: 'inset(0% 0% 78% 0%)' });
      gsap.set(q('.tip-flare'), { scale: 0.2, opacity: 0 });
      place();

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'hero',
          trigger: el,
          start: 'top top',
          end: '+=230%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: place,
        },
      });

      tl.to(q('.cue'), { opacity: 0, duration: 0.35 }, 0)
        // 1 · Tray rises smoothly; 10th stick rises flush with the other 9 sticks
        .to(q('.l-tray'), { yPercent: CHOREO.trayEndY, duration: 1.0, ease: 'power2.inOut' }, 0.15)
        .to(q('.l-stick'), { top: CHOREO.rise.top, duration: 1.0, ease: 'power2.inOut' }, 0.15)
        .to(q('.l-stick-img'), { clipPath: 'inset(0% 0% 48% 0%)', duration: 1.0, ease: 'power2.inOut' }, 0.15)

        // 2 · Box tilts LEFT while stick lifts out and arcs continuously (no pause)
        .to(q('.box'), { rotation: CHOREO.tiltDeg, duration: 1.7, ease: 'power2.inOut' }, 0.95)
        .to(
          q('.l-stick'),
          { left: CHOREO.lift.left, top: CHOREO.lift.top, rotation: CHOREO.lift.rot, duration: 0.75, ease: 'sine.in' },
          1.1,
        )
        .to(q('.l-stick-img'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: 'power1.out' }, 1.15)
        .to(
          q('.l-stick'),
          { left: CHOREO.arc.left, top: CHOREO.arc.top, rotation: CHOREO.arc.rot, duration: 0.85, ease: 'sine.out' },
          1.85,
        )

        // 3 · Continuous sweep straight onto the outer right edge and down the striker strip
        .to(
          q('.l-stick'),
          {
            left: CHOREO.strikeTop.left,
            top: CHOREO.strikeTop.top,
            rotation: CHOREO.strikeTop.rot,
            duration: 0.55,
            ease: 'sine.in',
          },
          2.7,
        )
        .to(
          q('.l-stick'),
          {
            left: CHOREO.strikeBot.left,
            top: CHOREO.strikeBot.top,
            rotation: CHOREO.strikeBot.rot,
            duration: 0.55,
            ease: 'power2.in',
            onUpdate: syncFlashToTip,
          },
          3.25,
        )

        // 4 · Immediate sparks + glowing tip flare + box recoil right as the stick scrapes
        .to(q('.tip-flare'), { scale: 1.35, opacity: 1, duration: 0.35, ease: 'power2.out' }, 3.3)
        .to(
          q('.box'),
          { keyframes: [{ x: -6 }, { x: 5 }, { x: -3 }, { x: 2 }, { x: 0 }], duration: 0.45, ease: 'power1.inOut' },
          3.35,
        )
        .to(prog, { p: 1, duration: 1.15, ease: 'power2.out', onUpdate: draw }, 3.3)

        // 5 · Immediate marigold ignition flash blooming straight into Act II (no black screen)
        .fromTo(
          flash,
          { scale: 0.04, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, ease: 'power2.in', onStart: syncFlashToTip },
          3.65,
        )
        .to(q('.scene'), { opacity: 0, duration: 0.05 }, 4.52)
        .to(q('.hero-canvas'), { opacity: 0, duration: 0.05 }, 4.52)
        .to(flash, { opacity: 0, duration: 0.8, ease: 'power2.out' }, 4.6);

      return () => c.clearRect(0, 0, window.innerWidth, window.innerHeight);
    });

    return () => mm.revert();
  }, []);

  const handleError = (k: Key) => {
    console.warn(`[Hero] Missing asset: ${asset(LAYERS[k])}`);
    setMissing((m) => ({ ...m, [k]: true }));
  };

  const missingList = (Object.keys(missing) as Key[]).filter((k) => missing[k]);
  const isLocal =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  return (
    <div className="hero-wrap pointer-events-none relative z-20 motion-safe:-mb-[100svh]">
      <section
        ref={root}
        data-nav-theme="dark"
        aria-label="Introduction"
        className="pointer-events-none relative h-[100svh] w-full overflow-hidden bg-transparent"
      >
        <div className="scene absolute inset-0 bg-terracotta">
          {!missing.bg && (
            <img
              src={asset(LAYERS.bg)}
              alt=""
              aria-hidden
              decoding="async"
              draggable={false}
              onError={() => handleError('bg')}
              className="absolute inset-0 h-full w-full select-none object-cover"
            />
          )}

          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="stage relative"
              style={{
                width: 'min(76vw, 420px, calc(72svh * 0.72))',
                aspectRatio: '72 / 100',
              }}
            >
              <div className="box relative h-full w-full" style={{ willChange: 'transform' }}>
                {!missing.tray && (
                  <img
                    src={asset(LAYERS.tray)}
                    alt=""
                    aria-hidden
                    decoding="async"
                    draggable={false}
                    onError={() => handleError('tray')}
                    className="l-tray absolute bottom-0 left-0 z-10 h-auto w-full select-none"
                    style={{ willChange: 'transform', clipPath: 'inset(0% 0% 62% 0%)' }}
                  />
                )}

                {!missing.sleeve && (
                  <img
                    src={asset(LAYERS.sleeve)}
                    alt="A PATAKHA matchbox: a veiled woman glances sideways on the label."
                    decoding="async"
                    draggable={false}
                    onError={() => handleError('sleeve')}
                    className="l-sleeve absolute bottom-0 left-0 z-20 h-auto w-full select-none"
                    style={{ willChange: 'transform' }}
                  />
                )}
              </div>

              {!missing.stick && (
                <div
                  className="l-stick pointer-events-none absolute z-30 w-0 overflow-visible"
                  style={{ height: CHOREO.stickHeight, willChange: 'transform, left, top' }}
                >
                  {/* Exact anchor on the red match head for sparks and live ignition flare */}
                  <span className="stick-tip pointer-events-none absolute left-0 top-[8%] h-1 w-1" aria-hidden>
                    <span
                      className="tip-flare pointer-events-none absolute -left-8 -top-8 block h-16 w-16 rounded-full opacity-0"
                      style={{
                        background:
                          'radial-gradient(circle, #FFF3B0 0%, #F0C619 38%, rgba(236,94,68,0.65) 65%, rgba(236,94,68,0) 100%)',
                        willChange: 'transform, opacity',
                      }}
                    />
                  </span>
                  <img
                    src={asset(LAYERS.stick)}
                    alt=""
                    aria-hidden
                    decoding="async"
                    draggable={false}
                    onError={() => handleError('stick')}
                    className="l-stick-img block h-full w-auto max-w-none -translate-x-1/2 select-none"
                    style={{ willChange: 'clip-path' }}
                  />
                </div>
              )}
            </div>
          </div>

          <div
            className="cue pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-3 pb-8 pt-24 text-ivory"
            style={{ background: 'linear-gradient(to top, rgba(23,11,14,0.65), rgba(23,11,14,0))' }}
          >
            <span className="mono text-[12px] uppercase">Scroll to strike</span>
            <span className="cue-line block h-10 w-px bg-ivory" aria-hidden />
          </div>
        </div>

        <canvas className="hero-canvas pointer-events-none absolute inset-0 z-30 h-full w-full" aria-hidden />
        <div
          className="flash pointer-events-none absolute z-40 rounded-full opacity-0"
          aria-hidden
          style={{
            background:
              'radial-gradient(circle closest-side, #FFF3B0 0%, #F0C619 32%, #EE9A2E 62%, #EC5E44 82%, rgba(236,94,68,0) 100%)',
            willChange: 'transform, opacity',
          }}
        />

        {isLocal && missingList.length > 0 && (
          <div className="mono fixed bottom-4 left-4 z-50 rounded bg-black/80 px-3 py-2 text-xs text-red-300">
            Missing in public/: {missingList.map((k) => LAYERS[k]).join(', ')}
          </div>
        )}
      </section>
    </div>
  );
}
