import { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({ value, duration = 1400 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  // Parse leading number, decimals, and trailing suffix (e.g. "3.2L+", "99.9%", "450+", "7 Days")
  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0;
  const suffix = match ? match[2] : '';

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;

    let rafId = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const start = performance.now();

          const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            setDisplay(`${current.toFixed(decimals)}${suffix}`);

            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            } else {
              setDisplay(value);
            }
          };

          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        } else {
          if (rafId) cancelAnimationFrame(rafId);
          setDisplay(`${(0).toFixed(decimals)}${suffix}`);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [value, duration, target, decimals, suffix]);

  return <span ref={ref}>{display}</span>;
}
