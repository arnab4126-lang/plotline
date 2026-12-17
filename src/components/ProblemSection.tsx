import { Clock, EyeOff, RefreshCw } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { FadingVideo } from './FadingVideo';

const PROBLEM_CARDS = [
  {
    icon: EyeOff,
    tags: ['Cold Ad Traffic', 'Lost Trust', 'Silent Feed', 'High CAC'],
    title: 'The Ghost-Town Feed',
    body: 'You pay to get shoppers onto Instagram, they tap your profile to check legitimacy, see your last post was 18 days ago — and quietly buy from a louder competitor.',
  },
  {
    icon: Clock,
    tags: ['Founder Bottleneck', 'No Camera Time', 'Zero Bandwidth', 'Burnout'],
    title: 'Camera Fatigue Kills Output',
    body: 'Between inventory, suppliers, and customer support, scripting and filming yourself 4 times a week isn’t sustainable. When the founder gets busy, the content stops.',
  },
  {
    icon: RefreshCw,
    tags: ['No Strategy', 'Late Edits', 'Zero Hooks', 'Constant Chasing'],
    title: 'Editors Aren’t Strategists',
    body: 'Hiring a freelancer still leaves you inventing angles, writing scripts, and chasing missed deadlines. Cutting clips without a story arc doesn’t turn views into checkout clicks.',
  },
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative min-h-screen bg-[#17191D] flex flex-col justify-between overflow-hidden film-grain"
    >
      {/* Atmospheric horizon seam blending Hero sky into dark architectural studio */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-44 z-[4] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(23,25,29,0.96) 0%, rgba(240,100,69,0.12) 38%, rgba(23,25,29,0) 100%)',
        }}
      />

      {/* Full-bleed dark studio backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/problem-backdrop.jpg')" }}
      />

      {SITE_CONFIG.problemVideoUrl && (
        <FadingVideo
          src={SITE_CONFIG.problemVideoUrl}
          className="absolute inset-0 w-full h-full object-cover z-[1] pointer-events-none"
        />
      )}

      {/* Subtle atmospheric contrast veil */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-b from-[#17191D]/65 via-[#17191D]/45 to-[#17191D]/92 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 xl:px-14 pt-24 sm:pt-28 pb-16 flex-1 flex flex-col justify-between">
        {/* 3-column upper stage: Heading | Reserved Reel Park Slot | Lead Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-8 lg:gap-10 items-center">
          <div>
            <p className="font-body font-semibold text-xs tracking-[0.14em] uppercase text-[#F06445] mb-4">
              01 · The Problem
            </p>
            <h2 className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-[3.45rem] xl:text-[3.85rem] leading-[0.94] tracking-[-0.035em]">
              Inconsistent content
              <br />
              <span className="font-serif italic font-normal text-[#F5F2EB] tracking-[-0.015em]">
                costs you sales.
              </span>
            </h2>
          </div>

          {/* Exact in-flow landing pad for ReelStage — guarantees zero overlap at every desktop width */}
          <div
            id="problem-reel-park"
            aria-hidden="true"
            className="hidden lg:block w-[196px] xl:w-[214px] aspect-[9/16] shrink-0 mx-auto"
          />

          <div>
            <p className="text-base sm:text-[17px] text-[#F5F2EB]/85 leading-relaxed">
              Your product is strong enough to win repeat buyers. Your ad spend is already
              working. What’s leaking revenue is a quiet feed that makes warm shoppers
              hesitate before checking out.
            </p>
            <p className="mt-4 font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#F06445]">
              3 silent leaks we fix in 14 days ↓
            </p>
          </div>
        </div>

        {/* Three liquid-glass diagnostic cards (reference 3-card Craft grid anatomy) */}
        <div
          id="problem-cards"
          className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-5"
        >
          {PROBLEM_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="liquid-glass rounded-[1.75rem] p-6 min-h-[290px] flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="liquid-glass-subtle w-11 h-11 rounded-[1rem] flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-[#F06445]" strokeWidth={1.8} />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5 max-w-[74%]">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="liquid-glass-subtle rounded-full px-2.5 py-1 text-[11px] font-body font-medium text-white/88 whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10">
                  <h3 className="font-serif italic text-white text-[1.9rem] leading-tight tracking-[-0.01em]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#F5F2EB]/86 leading-relaxed">
                    {card.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
