import { useEffect, useRef } from 'react';
import { gsap, MOTION_OK, FINE_POINTER } from '../lib/gsap';

/** Small trailing ring. Only mounts its behaviour on fine pointers without reduced motion. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
      gsap.set(el, { opacity: 1, xPercent: -50, yPercent: -50 });
      const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
      const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });
      const move = (e: PointerEvent) => {
        x(e.clientX);
        y(e.clientY);
        const hot = (e.target as Element | null)?.closest('a,button');
        gsap.to(el, { scale: hot ? 2.2 : 1, duration: 0.35, overwrite: 'auto' });
      };
      window.addEventListener('pointermove', move);
      return () => window.removeEventListener('pointermove', move);
    });
    return () => mm.revert();
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="cursor-ring pointer-events-none fixed left-0 top-0 z-[60] h-3 w-3 rounded-full border border-marigold bg-marigold/30 opacity-0"
    />
  );
}
