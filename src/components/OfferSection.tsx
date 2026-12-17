import { ArrowUpRight, CalendarCheck2, Check, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const DELIVERABLES = [
  {
    qty: '30 Days',
    name: 'Strategy & Content Calendar',
    detail:
      'Channel audit, competitor angle breakdown, content pillars, and a day-by-day posting schedule mapped to your highest-margin SKUs.',
  },
  {
    qty: '12 Videos',
    name: 'Faceless Short-Form Reels & TikToks',
    detail:
      '9:16 vertical product stories, tactile B-roll edits, kinetic captions, and retention-paced sound design — zero founder face-time required.',
  },
  {
    qty: '6 Decks',
    name: 'Conversion Carousels & Social Designs',
    detail:
      'Save-worthy educational, objection-busting, and social-proof carousels built in your exact brand palette and typography.',
  },
  {
    qty: '18 Total',
    name: 'Every Script, Hook & Caption Written',
    detail:
      'Word-for-word hooks, visual beats, conversion captions, and CTA copy drafted in your brand voice before a single frame is exported.',
  },
  {
    qty: 'Done-For-You',
    name: 'Full Scheduling & Light Management',
    detail:
      'Everything uploaded, formatted, and scheduled across Instagram & TikTok so an entire month goes live automatically.',
  },
];

export function OfferSection() {
  return (
    <section
      id="offer"
      className="relative bg-[#F5F2EB] text-[#17191D] py-24 sm:py-32 border-t border-[#D5D0C5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        {/* Top asymmetric header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-[#D5D0C5]">
          <div className="lg:col-span-7">
            <p className="font-body font-semibold text-xs tracking-[0.14em] uppercase text-[#F06445] mb-4">
              02 · The Offer
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[4rem] leading-[0.95] tracking-[-0.03em] text-[#17191D]">
              The 14-Day{' '}
              <span className="font-serif italic font-normal text-[#F06445]">
                Content Launch.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#4B5058] leading-relaxed">
              A low-risk, fixed-scope sprint that hands you a full month of ready-to-post
              e-commerce content in two weeks — without hiring an in-house team or signing
              a blind 6-month retainer.
            </p>
          </div>
        </div>

        {/* Asymmetric Split: Left Deliverable Stack (7 cols) / Right Pricing & Retainer Card (5 cols) */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Deliverable Stack */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-6">
              <span className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#747A82]">
                Everything included in your sprint
              </span>
              <span className="font-body font-medium text-xs text-[#17191D] bg-[#EBE6DB] px-3 py-1 rounded-full">
                18 Finished Assets · 14 Days
              </span>
            </div>

            <div className="divide-y divide-[#D5D0C5] border-y border-[#D5D0C5]">
              {DELIVERABLES.map((item) => (
                <div
                  key={item.name}
                  className="py-6 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-3 sm:gap-6 items-start"
                >
                  <div className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.1em] text-[#F06445] pt-1">
                    <span className="h-5 w-5 rounded-full bg-[#F06445]/12 flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-[#F06445]" strokeWidth={2.8} />
                    </span>
                    {item.qty}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#17191D]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-[#535962] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Fast milestone ribbon */}
            <div className="mt-8 rounded-2xl bg-[#EBE6DB]/75 border border-[#D5D0C5] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <CalendarCheck2 className="h-5 w-5 text-[#F06445] shrink-0" />
                <p className="text-sm font-medium text-[#17191D]">
                  <span className="font-body font-semibold uppercase text-xs text-[#747A82] mr-2">
                    Timeline:
                  </span>
                  Kickoff Day 1 → First 3 videos by Day 5 → Full month live by Day 14.
                </p>
              </div>
            </div>
          </div>

          {/* Right Sticky Pricing & Retainer Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-[1.6rem] bg-[#17191D] text-[#F5F2EB] p-7 sm:p-8 shadow-2xl border border-[#2C3038] relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#F06445]/18 blur-3xl pointer-events-none"
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 font-body font-semibold text-[11px] tracking-[0.12em] uppercase px-3 py-1.5 rounded-full bg-[#F06445]/16 text-[#F06445] border border-[#F06445]/30">
                  <Sparkles className="h-3.5 w-3.5" />
                  Founding Client Rate · {SITE_CONFIG.foundingSpotsLeft} of{' '}
                  {SITE_CONFIG.foundingSpotsTotal} Spots Open
                </div>

                <div className="mt-6 flex items-baseline gap-3">
                  <span className="font-display font-extrabold text-5xl sm:text-6xl tracking-[-0.04em] text-white">
                    {SITE_CONFIG.pricing.foundingRange}
                  </span>
                  <span className="text-sm font-body font-medium text-[#747A82] line-through">
                    {SITE_CONFIG.pricing.standardRange} standard
                  </span>
                </div>

                <p className="mt-2 text-sm text-[#F5F2EB]/78">
                  One-time launch sprint ($400–$500 founding rate for our first 3 brands;
                  $800–$1,000 standard afterward).
                </p>

                <div className="mt-6 pt-6 border-t border-white/12 space-y-3 text-sm text-[#F5F2EB]/88">
                  <div className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#F06445] mt-0.5 shrink-0" />
                    <span>
                      <strong className="text-white">Zero upfront risk:</strong> pay only
                      after you approve the first 3 videos on Day 5.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#F06445] mt-0.5 shrink-0" />
                    <span>
                      <strong className="text-white">Built for e-commerce:</strong> product
                      storytelling tied directly to PDP clicks &amp; saves.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#F06445] mt-0.5 shrink-0" />
                    <span>
                      <strong className="text-white">No long-term lock-in:</strong> keep
                      every asset forever, even if you only run the sprint.
                    </span>
                  </div>
                </div>

                <a
                  href="#book"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F06445] hover:bg-[#DF5233] text-white font-semibold text-[15px] px-6 py-4 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_12px_28px_rgba(240,100,69,0.3)]"
                >
                  Book a free content audit
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
                </a>
              </div>
            </div>

            {/* Transparent Next-Step Monthly Retainer Callout */}
            <div className="rounded-[1.35rem] bg-white border border-[#D5D0C5] p-6">
              <p className="font-body font-semibold text-[11px] tracking-[0.12em] uppercase text-[#747A82]">
                What happens after Day 14?
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h3 className="font-display font-bold text-lg text-[#17191D]">
                  Ongoing Monthly Engine
                </h3>
                <span className="font-body text-sm font-semibold text-[#F06445]">
                  {SITE_CONFIG.pricing.retainerRange}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#535962] leading-relaxed">
                Love the results? Continue month-to-month depending on output volume — same
                strategy-first workflow, zero recruiting overhead.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
