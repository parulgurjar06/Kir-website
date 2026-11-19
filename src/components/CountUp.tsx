import { useEffect, useRef, useState } from 'react';

const noMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type CountUpProps = { end: number; suffix?: string; duration?: number };

/** Animates a number from 0 to `end` when it scrolls into view. */
export const CountUp = ({ end, suffix = '', duration = 1600 }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(noMotion ? end : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (noMotion) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        setValue(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [end, duration]);

  return <span ref={ref}>{value}{suffix}</span>;
};

export default CountUp;
