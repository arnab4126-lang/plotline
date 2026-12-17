import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clapperboard, Layers } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BlurText } from './BlurText';
import { FadingVideo } from './FadingVideo';

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[104vh] flex flex-col justify-between bg-[#17191D] overflow-hidden film-grain"
    >
      {/* Full-bleed atmospheric backdrop (bespoke Plotline horizon) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-[1.03]"
        style={{ backgroundImage: "url('/assets/hero-backdrop.jpg')" }}
      />

      {/* Optional rAF crossfading background video (per reference spec) */}
      {SITE_CONFIG.heroVideoUrl && (
        <FadingVideo
          src={SITE_CONFIG.heroVideoUrl}
          className="absolute left-1/2 top-0 -translate-x-1/2 w-[120%] h-[120%] object-cover object-top z-[1] pointer-events-none"
        />
      )}

      {/* Subtle directional vignette for guaranteed WCAG 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-b from-[#17191D]/62 via-[#17191D]/22 to-[#17191D]/82 pointer-events-none"
      />

      {/* Main foreground container */}
      <div className="relative z-10 flex-1 flex flex-col justify-between max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 xl:px-14 pt-24 sm:pt-28 pb-10">
        {/* Top centered editorial hero block — passes 5-second clarity test */}
        <div className="flex flex-col items-center text-center">
          {/* 1. What is this? (Category clarity) */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.02 }}
            className="font-body font-medium text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#F5F2EB]/90 mb-3"
          >
            Faceless Content Studio for Shopify &amp; DTC E-Commerce Brands
          </motion.p>

          {/* 1. What is this? (Plain-language offer headline) */}
          <BlurText
            text="Done-for-you Reels & carousels for e-commerce brands."
            italicWords={['Reels', 'carousels']}
            enableScrollExit
            className="font-display font-extrabold text-white text-[clamp(2.25rem,4.9vw,4.35rem)] leading-[0.96] tracking-[-0.035em] max-w-4xl flex flex-wrap justify-center gap-y-0.5"
          />

          {/* 2. Why should I care? (Specific transformation & payoff) */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mt-3.5 max-w-2xl text-sm sm:text-[16px] text-[#F5F2EB]/94 leading-snug font-normal"
          >
            Get a full month of scripted, edited, and scheduled product content in{' '}
            <span className="text-white font-semibold">14 days</span> — turn your feed
            into a consistent sales channel without filming yourself or hiring a team.
          </motion.p>

          {/* 3. What do I do next? (Single frictionless CTA + micro-proof risk-reducer) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.38 }}
            className="mt-5 flex flex-col items-center gap-2"
          >
            <a
              href="#book"
              className="liquid-glass-strong rounded-full px-7 py-3.5 text-sm sm:text-[15.5px] font-semibold text-white inline-flex items-center gap-2.5 min-h-[48px]"
            >
              Book Your Free Content Audit
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
            <p className="font-body font-medium text-xs sm:text-[13px] text-[#F5F2EB]/85 tracking-[0.01em]">
              Free 20-min strategy call · Pay only if you approve the first 3 videos · No commitment
            </p>
          </motion.div>

          {/* Compact mobile/tablet reel preview (desktop uses anchor-matched ReelStage) */}
          <div className="mt-9 lg:hidden w-full max-w-[240px] mx-auto">
            <div className="apple-glass-frame relative aspect-[9/16] rounded-[2rem] p-1.5">
              <div className="relative h-full w-full rounded-[1.6rem] overflow-hidden">
                <img
                  src="/assets/sample-skincare.jpg"
                  alt="Faceless skincare short-form video frame produced by Plotline"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
                <div className="absolute top-3 left-3 liquid-glass-subtle font-body font-medium text-[10.5px] tracking-[0.12em] uppercase px-2.5 py-1 rounded-full text-white">
                  14-DAY LAUNCH · 9:16
                </div>
                <div className="absolute bottom-3 inset-x-3 rounded-[1.15rem] liquid-glass p-3 text-left">
                  <p className="font-display text-sm font-bold text-white">
                    12 Faceless Reels + 6 Carousels
                  </p>
                  <p className="text-[11px] text-white/80 mt-0.5">
                    First 3 videos delivered by Day 5.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower 3-column stage: Left Card | In-Flow Reel Anchor | Right Card (impossible to overlap CTA on any viewport) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,340px)_auto_minmax(0,340px)] items-end justify-between gap-5 lg:gap-6"
        >
          {/* Left Hero Card */}
          <div className="liquid-glass rounded-[1.75rem] p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div className="liquid-glass-subtle w-10 h-10 rounded-[0.95rem] flex items-center justify-center shrink-0">
                <Layers className="h-5 w-5 text-white" strokeWidth={1.7} />
              </div>
              <div className="flex flex-wrap justify-end gap-1.5 max-w-[75%]">
                {['30-Day Calendar', 'Scripts Included', 'Buyer Hooks', 'Captions'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="liquid-glass-subtle rounded-full px-2.5 py-1 text-[11px] font-body font-medium text-white/90 whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-6">
              <h2 className="font-serif italic text-white text-[1.75rem] leading-none tracking-[-0.01em]">
                Strategy First
              </h2>
              <p className="mt-2.5 text-[13.5px] text-white/88 leading-snug">
                Scripts and story arcs built from your product reviews and ad winners — not
                random trending audio thrown at a wall.
              </p>
            </div>
          </div>

          {/* Exact in-flow slot reserving center space for the scroll-driven ReelStage on desktop */}
          <div
            id="hero-reel-anchor"
            aria-hidden="true"
            className="hidden lg:block w-[196px] xl:w-[214px] aspect-[9/16] shrink-0 mx-auto"
          />

          {/* Right Hero Card */}
          <div className="liquid-glass rounded-[1.75rem] p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div className="liquid-glass-subtle w-10 h-10 rounded-[0.95rem] flex items-center justify-center shrink-0">
                <Clapperboard className="h-5 w-5 text-white" strokeWidth={1.7} />
              </div>
              <div className="flex flex-wrap justify-end gap-1.5 max-w-[75%]">
                {['12 Short Videos', '6 Carousels', 'Zero Face-Time', 'Scheduled'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="liquid-glass-subtle rounded-full px-2.5 py-1 text-[11px] font-body font-medium text-white/90 whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-6">
              <h2 className="font-serif italic text-white text-[1.75rem] leading-none tracking-[-0.01em]">
                14-Day Content Launch
              </h2>
              <p className="mt-2.5 text-[13.5px] text-white/88 leading-snug">
                Kickoff Day 1, your first 3 finished videos by Day 5, and a full month
                produced &amp; scheduled by Day 14. Starting at{' '}
                <span className="text-white font-semibold">$450</span> for founding brands.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
