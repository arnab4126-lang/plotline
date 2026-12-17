import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface ReelFrame {
  tag: string;
  title: string;
  caption: string;
  image: string;
  timestamp: string;
}

const REEL_FRAMES: ReelFrame[] = [
  {
    tag: '01 · HOOK',
    title: 'Stop scrolling in 1.8s',
    caption: 'Macro product tension + sharp buyer-objection opener.',
    image: '/assets/sample-skincare.jpg',
    timestamp: '00:02',
  },
  {
    tag: '02 · STORY',
    title: 'Show the mechanism',
    caption: 'Sensory ritual cuts that sell quality without founder face-time.',
    image: '/assets/sample-beverage.jpg',
    timestamp: '00:11',
  },
  {
    tag: '03 · CONVERT',
    title: 'Drive Shopify clicks',
    caption: 'Clean proof & direct offer framing built for saves and PDP traffic.',
    image: '/assets/sample-footwear.jpg',
    timestamp: '00:21',
  },
];

/**
 * Anchor-driven scroll-reactive editorial reel centerpiece.
 * Measures the exact in-flow `#hero-reel-anchor` and `#problem-reel-park` slots
 * so it NEVER overlaps Hero copy, CTA buttons, or Problem headings at any viewport
 * height or width (1024x600, 1280x720, 1366x768, 1440x900, 1920x1080).
 * Below 1024px (tablet/mobile), the static in-flow card inside Hero takes over.
 */
export function ReelStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;

    let rafId: number | null = null;
    let lastIdx = 0;

    const update = () => {
      rafId = null;

      if (window.innerWidth < 1024) {
        stage.style.display = 'none';
        return;
      }

      const startEl = document.getElementById('hero-reel-anchor');
      const endEl = document.getElementById('problem-reel-park');
      if (!startEl || !endEl) {
        stage.style.display = 'none';
        return;
      }

      stage.style.display = 'block';

      const scrollY = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0);
      const startRect = startEl.getBoundingClientRect();
      const endRect = endEl.getBoundingClientRect();

      // Document coordinates of the exact start & park slots
      const startCenterX = startRect.left + startRect.width / 2;
      const startDocY = startRect.top + scrollY;
      const endCenterX = endRect.left + endRect.width / 2;
      const endDocY = endRect.top + scrollY;

      const cardW = startRect.width;
      const cardH = startRect.height;

      // Scroll progress: 0 when top of page, 1 when end slot sits comfortably in viewport
      const startScroll = 0;
      const desiredEndViewportTop = Math.max(88, (window.innerHeight - cardH) * 0.42);
      const endScroll = Math.max(120, endDocY - desiredEndViewportTop);

      const rawProgress = (scrollY - startScroll) / (endScroll - startScroll);
      const p = prefersReduced ? 0 : Math.max(0, Math.min(1, rawProgress));

      // Interpolate document Y from exact start slot to exact park slot
      const currentDocY = startDocY + (endDocY - startDocY) * p;
      const currentCenterX = startCenterX + (endCenterX - startCenterX) * p;
      const viewportY = currentDocY - scrollY;

      stage.style.width = `${cardW}px`;
      stage.style.height = `${cardH}px`;
      stage.style.transform = `translate3d(${(currentCenterX - cardW / 2).toFixed(1)}px, ${viewportY.toFixed(1)}px, 0)`;

      // Hide smoothly once scrolled well past the Problem section into Offer
      const fadeOutStart = endDocY + cardH * 0.45;
      const isOffscreen = scrollY > fadeOutStart + window.innerHeight;
      stage.style.visibility = isOffscreen ? 'hidden' : 'visible';

      if (!prefersReduced) {
        // Smooth 3D editorial turn during transition, settling flat at start (0) and park (1)
        const easeArc = Math.sin(p * Math.PI);
        const rotateY = Math.sin(p * Math.PI * 2) * 15;
        const rotateZ = easeArc * -3.5;
        const scale = 1 + easeArc * 0.03;
        card.style.transform = `perspective(1200px) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      } else {
        card.style.transform = 'none';
      }

      const nextIdx = Math.min(
        REEL_FRAMES.length - 1,
        Math.floor(p * REEL_FRAMES.length)
      );
      if (nextIdx !== lastIdx) {
        lastIdx = nextIdx;
        setActiveIdx(nextIdx);
      }
    };

    const onScrollOrResize = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    // Re-sync after fonts and Framer Motion entrance transforms settle
    const settleTimer1 = window.setTimeout(update, 180);
    const settleTimer2 = window.setTimeout(update, 1150);
    update();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer1);
      window.clearTimeout(settleTimer2);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [prefersReduced]);

  const current = REEL_FRAMES[activeIdx];

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="hidden lg:block fixed top-0 left-0 z-30 pointer-events-none will-change-transform"
    >
      <div
        ref={cardRef}
        className="apple-glass-frame relative h-full w-full rounded-[2rem] p-1.5 will-change-transform"
      >
        <div className="relative h-full w-full rounded-[1.6rem] overflow-hidden bg-[#17191D]">
          {REEL_FRAMES.map((frame, i) => (
            <img
              key={frame.tag}
              src={frame.image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                i === activeIdx ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          <div className="absolute inset-0 bg-gradient-to-b from-black/48 via-transparent to-black/82" />

          <div className="relative z-10 flex items-center justify-between px-3 pt-3">
            <span className="liquid-glass-subtle font-body font-semibold text-[10.5px] tracking-[0.12em] uppercase px-2.5 py-1 rounded-full text-white/95">
              {current.tag}
            </span>
            <span className="liquid-glass-subtle font-body font-medium text-[10.5px] tabular-nums text-white/90 px-2 py-0.5 rounded-full">
              {current.timestamp}
            </span>
          </div>

          <div className="absolute inset-x-2.5 bottom-2.5 z-10 rounded-[1.15rem] liquid-glass p-2.5">
            <div className="flex items-center gap-1.5 mb-1.5">
              {REEL_FRAMES.map((f, idx) => (
                <span
                  key={f.tag}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === activeIdx ? 'w-5 bg-[#F06445]' : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>
            <p className="font-display text-[13px] font-bold text-white leading-tight">
              {current.title}
            </p>
            <p className="mt-1 text-[10.5px] leading-snug text-white/82">
              {current.caption}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
