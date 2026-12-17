export const SITE_CONFIG = {
  brandName: 'Plotline',
  tagline: 'Strategic. Creative. Reliable.',
  // Swap with your real Cal.com or Calendly booking URL
  bookingUrl: 'https://cal.com/plotline/content-audit',
  contactEmail: 'hello@plotlinestudio.co',
  // Optional looping background MP4 URLs (rAF-crossfaded, falls back seamlessly to bespoke photography)
  heroVideoUrl: '',
  problemVideoUrl: '',
  foundingSpotsTotal: 3,
  foundingSpotsLeft: 2,
  pricing: {
    foundingRange: '$450',
    foundingNote: 'Founding client rate ($400–$500) for our first 3 brands',
    standardRange: '$900',
    standardNote: 'Standard 14-Day Launch rate ($800–$1,000)',
    retainerRange: '$900–$1,500/mo',
  },
} as const;

export interface PortfolioSample {
  id: string;
  brand: string;
  category: 'Skincare' | 'Food & Bev' | 'Wellness' | 'Apparel';
  format: 'Faceless Reel' | 'Conversion Carousel';
  durationOrSlides: string;
  image: string;
  hook: string;
  objective: string;
  scriptBeats: { beat: string; time: string; line: string }[];
  carouselSlides?: { heading: string; detail: string }[];
  metricsNote: string;
}

export const PORTFOLIO_SAMPLES: PortfolioSample[] = [
  {
    id: 'solis-serum',
    brand: 'Solis Botanicals',
    category: 'Skincare',
    format: 'Faceless Reel',
    durationOrSlides: '0:24 · 9:16',
    image: '/assets/sample-skincare.jpg',
    hook: '“Stop layering 6 actives when your barrier is already screaming.”',
    objective: 'Product education & cold-traffic thumb-stop without founder on camera',
    scriptBeats: [
      {
        beat: '01 · Visual Hook',
        time: '0:00–0:03',
        line: 'Macro drop hits warm travertine; bold on-screen caption challenges over-complicated routines.',
      },
      {
        beat: '02 · Mechanism',
        time: '0:03–0:14',
        line: 'Texture pull + 3 ingredient callouts tied directly to redness relief within 7 nights.',
      },
      {
        beat: '03 · Conversion Close',
        time: '0:14–0:24',
        line: 'Clean shelf shot + subtle urgency CTA pointing straight to the 30-day starter kit.',
      },
    ],
    metricsNote: 'Built for Shopify PDP & Instagram Reels retargeting',
  },
  {
    id: 'kuro-tonic',
    brand: 'Kuro Roasters',
    category: 'Food & Bev',
    format: 'Faceless Reel',
    durationOrSlides: '0:19 · 9:16',
    image: '/assets/sample-beverage.jpg',
    hook: '“Why your $7 iced latte tastes flat by 10am — and the 20-second fix.”',
    objective: 'Sensory ASMR ritual engineered for saves, shares, and subscription clicks',
    scriptBeats: [
      {
        beat: '01 · Sensory Hook',
        time: '0:00–0:03',
        line: 'Ice crack + dark espresso swirling through tonic in crisp golden morning light.',
      },
      {
        beat: '02 · Story Turn',
        time: '0:03–0:12',
        line: 'Side-by-side comparison of burnt café roast vs. cold-steeped single-origin concentrate.',
      },
      {
        beat: '03 · Direct CTA',
        time: '0:12–0:19',
        line: 'Cost-per-cup breakdown ($1.40/pour) closing on the 2-bottle trial bundle.',
      },
    ],
    metricsNote: 'Designed for high-retention watch time & bio-link clicks',
  },
  {
    id: 'kinto-matcha',
    brand: 'Sora Matcha',
    category: 'Wellness',
    format: 'Conversion Carousel',
    durationOrSlides: '7 Slides · 3:4',
    image: '/assets/sample-home.jpg',
    hook: '“Why ceremonial first-harvest tastes sweet — and why grocery matcha turns bitter.”',
    objective: 'High-save educational carousel that justifies premium AOV ($48+ tins)',
    scriptBeats: [
      {
        beat: 'Slide 1 · Pattern Interrupt',
        time: 'Cover',
        line: 'Overhead sunlit whisk + emerald crema frame with bold color-comparison headline.',
      },
      {
        beat: 'Slides 2–5 · Proof Arc',
        time: 'Middle',
        line: 'Shade-grown L-theanine levels, stone-milled texture, and 30-second morning whisk ratio.',
      },
      {
        beat: 'Slides 6–7 · Soft Sell',
        time: 'Close',
        line: 'Verified customer quote + direct CTA to the first-order whisk & tin starter set.',
      },
    ],
    carouselSlides: [
      {
        heading: '01 · Color Tells the Harvest',
        detail: 'Shade-grown Uji leaves hold deep jade chlorophyll; dull olive powder signals late-cut bitterness.',
      },
      {
        heading: '02 · Clean Energy Curve',
        detail: 'Natural L-theanine slows caffeine absorption — 4 hours of calm focus without the 2pm crash.',
      },
      {
        heading: '03 · The 30-Second Ratio',
        detail: '2g sifted matcha + 60ml water at 78°C. Whisk in an M-motion until micro-foam lifts.',
      },
      {
        heading: '04 · Start With the Ritual Tin',
        detail: '30 servings per tin ($1.45/cup). Free bamboo whisk included on first subscription drop.',
      },
    ],
    metricsNote: 'Structured for Instagram saves & warm audience conversion',
  },
  {
    id: 'terracotta-runner',
    brand: 'Vero Footwear',
    category: 'Apparel',
    format: 'Faceless Reel',
    durationOrSlides: '0:21 · 9:16',
    image: '/assets/sample-footwear.jpg',
    hook: '“One sneaker, 14,000 steps, zero break-in blisters — here’s what’s inside the sole.”',
    objective: 'Zero-face product launch reel built for organic reach & paid ad whitelisting',
    scriptBeats: [
      {
        beat: '01 · Object Hook',
        time: '0:00–0:03',
        line: 'Sunlit floating cream & suede sneaker over terracotta plinth with kinetic type callout.',
      },
      {
        beat: '02 · Feature Breakdown',
        time: '0:03–0:14',
        line: 'Three tight macro cuts: Italian suede toe box, dual-density footbed, stitched cup sole.',
      },
      {
        beat: '03 · Offer Close',
        time: '0:14–0:21',
        line: 'Clean restock notice + 30-day wear-test guarantee pointing to the Shopify product page.',
      },
    ],
    metricsNote: 'Built to double as organic Reel + top-of-funnel Meta creative',
  },
];

export const PROCESS_STEPS = [
  {
    day: 'Day 01',
    title: 'Kickoff & Angle Audit',
    description:
      'A focused 25-minute intake call. We audit your Shopify store, ad winners, customer reviews, and competitors to map out 30 days of commercial angles.',
    output: '30-Day Strategy + Content Calendar',
  },
  {
    day: 'Day 03',
    title: 'Scripts & Visual Storyboards',
    description:
      'We write every hook, beat, caption, and carousel frame first. No random trends — every piece connects back to a buying objection or product benefit.',
    output: '18 Approved Scripts & Captions',
  },
  {
    day: 'Day 05',
    title: 'First 3 Videos — Your Approval Gate',
    description:
      'You receive the first 3 finished faceless short videos within five days. Watch them, review the pacing and brand feel, and pay only if you approve them.',
    output: '3 Final Reels + Zero-Risk Sign-off',
  },
  {
    day: 'Day 14',
    title: 'Full Month Delivered & Scheduled',
    description:
      'Once approved, our production system finishes the remaining 9 videos and 6 carousels, loads every post into your scheduler, and hands you a full month live.',
    output: '12 Reels · 6 Carousels · Scheduled',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Do I or my team ever have to get on camera?',
    answer:
      'Never. Every video and carousel is scripted and produced specifically as faceless content — using product visuals, tactile B-roll, motion typography, voiceover, and crisp commercial storytelling so your brand stays front and center without draining founder time.',
  },
  {
    question: 'How do you produce videos if we don’t have a huge footage library?',
    answer:
      'We work with what you already have (Shopify product photos, existing clips, UGC raw files, reviews) and combine them with clean motion design, editorial product treatments, and structured B-roll shot lists if you want to send a 10-minute phone clip. Most Shopify brands already have 80% of the assets needed to launch.',
  },
  {
    question: 'How does the “pay only if you approve the first 3 videos” guarantee work?',
    answer:
      'Exactly as stated. We map your 30-day calendar, write the scripts, and deliver the first 3 finished short-form videos by Day 5. If you love the direction, we finalize payment and finish the rest of the month by Day 14. If it’s not a fit, you walk away owing nothing.',
  },
  {
    question: 'How are you different from hiring a freelance video editor?',
    answer:
      'Freelancers wait for you to hand them ideas, scripts, and raw cuts — which means you are still the bottleneck. Plotline is strategy-first: we own the research, hooks, scripts, visual production, captions, and scheduling inside one structured system so nothing stalls mid-month.',
  },
  {
    question: 'What happens after the 14-Day Content Launch?',
    answer:
      'There is zero lock-in. If you love the output and want your channels running effortlessly every month, we roll into a simple monthly retainer ($900–$1,500/mo depending on volume) where we double down on what drove saves, clicks, and sales.',
  },
  {
    question: 'Who is Plotline built for right now?',
    answer:
      'Primarily Shopify and Instagram-first DTC e-commerce brands doing roughly $5k–$100k/month without an in-house content team. We also occasionally partner with busy boutique agencies and real estate teams that need consistent, high-trust social presence without stepping in front of a camera.',
  },
];

export const FOUNDERS = [
  {
    initials: 'P1',
    name: 'Co-Founder One',
    role: 'Strategy, Scripting & Story Architecture',
    bio: 'Obsessed with why shoppers stop scrolling in the first two seconds. Turns product reviews, PDP angles, and brand positioning into tight hooks and scripts that read like real stories instead of stiff ads.',
    focus: 'Hooks · Calendars · Buyer Psychology',
  },
  {
    initials: 'P2',
    name: 'Co-Founder Two',
    role: 'Visual Production & Delivery Systems',
    bio: 'Leads editing, motion craft, and the internal production workflow behind Plotline — keeping every batch on schedule from Day 1 kickoff to Day 14 scheduled calendar without missed deadlines or agency bloat.',
    focus: 'Motion Craft · Carousels · Production Pipeline',
  },
];
