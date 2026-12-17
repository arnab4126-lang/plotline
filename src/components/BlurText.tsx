import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface BlurTextProps {
  text: string;
  className?: string;
  italicWords?: string[];
  accentWords?: string[];
  enableScrollExit?: boolean;
}

/**
 * Word-by-word blur-in entrance + optional letter-by-letter scroll exit
 * adapted directly from the reference design system.
 */
export function BlurText({
  text,
  className = '',
  italicWords = [],
  accentWords = [],
  enableScrollExit = false,
}: BlurTextProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Scroll-driven letter-by-letter left-glide & blur exit (personalized from Watermelon Landing.dc.html)
  useEffect(() => {
    if (!enableScrollExit || prefersReduced) return;
    const root = containerRef.current;
    if (!root) return;

    let rafId: number | null = null;

    const apply = () => {
      rafId = null;
      const top = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0);
      const span = Math.max(1, window.innerHeight * 0.42);
      const p = Math.min(1, Math.max(0, top / span));

      const letters = root.querySelectorAll<HTMLElement>('[data-exit-char]');
      if (!letters.length) return;

      const maxLead = 0.48;
      const n = letters.length;
      const travel = Math.min(window.innerWidth * 0.55, 620);

      for (let i = 0; i < n; i++) {
        const lead = n > 1 ? maxLead * (i / (n - 1)) : 0;
        const q = Math.min(1, Math.max(0, (p - lead) / (1 - maxLead)));
        const eased = Math.pow(q, 0.72);
        const s = letters[i].style;
        s.transform = q > 0 ? `translateX(${-eased * travel}px)` : 'none';
        s.opacity = q > 0 ? String(Math.max(0, 1 - q * 1.35)) : '1';
        s.filter = q > 0 ? `blur(${(q * 6).toFixed(2)}px)` : 'none';
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(apply);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    apply();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enableScrollExit, prefersReduced]);

  const words = text.split(' ');
  const italicSet = new Set(italicWords.map((w) => w.toLowerCase()));
  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));

  return (
    <h1 ref={containerRef} className={className}>
      {words.map((word, wordIdx) => {
        const clean = word.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase();
        const isItalic = italicSet.has(clean);
        const isAccent = accentSet.has(clean);

        return (
          <motion.span
            key={`${word}-${wordIdx}`}
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { filter: 'blur(10px)', opacity: 0, y: 42 }
            }
            animate={
              visible
                ? prefersReduced
                  ? { opacity: 1 }
                  : {
                      filter: ['blur(10px)', 'blur(4px)', 'blur(0px)'],
                      opacity: [0, 0.55, 1],
                      y: [42, -4, 0],
                    }
                : undefined
            }
            transition={{
              duration: 0.7,
              times: [0, 0.5, 1],
              ease: 'easeOut',
              delay: wordIdx * 0.085,
            }}
            style={{ display: 'inline-block', marginRight: '0.24em' }}
            className={`${isItalic ? 'font-serif italic font-normal tracking-[-0.02em]' : ''} ${
              isAccent ? 'text-[#F06445]' : ''
            }`}
          >
            {enableScrollExit
              ? Array.from(word).map((ch, chIdx) => (
                  <span
                    key={chIdx}
                    data-exit-char
                    style={{ display: 'inline-block', whiteSpace: 'pre' }}
                  >
                    {ch}
                  </span>
                ))
              : word}
          </motion.span>
        );
      })}
    </h1>
  );
}
