import { ArrowUpRight, ShieldCheck } from 'lucide-react';

export function GuaranteeSection() {
  return (
    <section
      id="guarantee"
      className="relative bg-[#17191D] text-[#F5F2EB] py-24 sm:py-28 overflow-hidden film-grain"
    >
      {/* Subtle atmospheric backdrop continuity */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: "url('/assets/problem-backdrop.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#17191D] via-[#17191D]/82 to-[#17191D]/95"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-14">
        <div className="liquid-glass rounded-[2rem] p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#F06445]">
                <ShieldCheck className="h-4 w-4" />
                05 · The Zero-Risk Guarantee
              </div>

              <h2 className="mt-5 font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.5rem] leading-[0.98] tracking-[-0.03em] text-white">
                Pay only if you approve the{' '}
                <span className="font-serif italic font-normal text-[#F06445]">
                  first 3 videos.
                </span>
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#F5F2EB]/84 leading-relaxed max-w-2xl">
                Most agencies ask for thousands upfront before you ever see how they think
                about your brand. We flip it: we build your 30-day strategy, script the
                angles, and deliver your first 3 finished faceless videos by Day 5. If
                they don’t meet your bar, you pay nothing.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-4 lg:items-end">
              <div className="w-full rounded-2xl bg-black/35 border border-white/12 p-5">
                <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#747A82]">
                  The Deal
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#F5F2EB]/90">
                  <li>01. See 3 real finished videos on Day 5</li>
                  <li>02. Approve quality, hooks &amp; pacing</li>
                  <li>03. Only then unlock the full month</li>
                </ul>
              </div>

              <a
                href="#book"
                className="w-full liquid-glass-strong rounded-full px-6 py-4 text-center text-[15px] font-semibold text-white inline-flex items-center justify-center gap-2"
              >
                Book your free audit
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
