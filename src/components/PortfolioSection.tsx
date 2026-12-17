import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, Film, Layers } from 'lucide-react';
import { PORTFOLIO_SAMPLES, type PortfolioSample } from '../config/site';

type FilterMode = 'All' | 'Faceless Reel' | 'Conversion Carousel';

export function PortfolioSection() {
  const [filter, setFilter] = useState<FilterMode>('All');
  const [selectedId, setSelectedId] = useState<string>(PORTFOLIO_SAMPLES[0].id);
  const [carouselIdx, setCarouselIdx] = useState<number>(0);

  const visibleSamples =
    filter === 'All'
      ? PORTFOLIO_SAMPLES
      : PORTFOLIO_SAMPLES.filter((item) => item.format === filter);

  const selected: PortfolioSample =
    visibleSamples.find((s) => s.id === selectedId) ?? visibleSamples[0];

  const handleSelect = (sample: PortfolioSample) => {
    setSelectedId(sample.id);
    setCarouselIdx(0);
  };

  return (
    <section
      id="samples"
      className="relative bg-[#17191D] text-[#F5F2EB] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header + Filter pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/12">
          <div className="max-w-2xl">
            <p className="font-body font-semibold text-xs tracking-[0.14em] uppercase text-[#F06445] mb-4">
              03 · Portfolio Samples
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[4rem] leading-[0.95] tracking-[-0.03em] text-white">
              Strategy you can{' '}
              <span className="font-serif italic font-normal text-[#F5F2EB]">
                actually watch.
              </span>
            </h2>
            <p className="mt-4 text-base text-[#F5F2EB]/78 leading-relaxed">
              Every sample below starts with a buyer objection and a tight script before a
              single clip is cut. Select any concept to inspect the hook and beat-by-beat
              script breakdown.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio samples by format"
            className="inline-flex flex-wrap items-center gap-2 self-start lg:self-end"
          >
            {(['All', 'Faceless Reel', 'Conversion Carousel'] as FilterMode[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab);
                    const nextList =
                      tab === 'All'
                        ? PORTFOLIO_SAMPLES
                        : PORTFOLIO_SAMPLES.filter((s) => s.format === tab);
                    if (nextList[0]) {
                      setSelectedId(nextList[0].id);
                      setCarouselIdx(0);
                    }
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-body font-semibold uppercase tracking-[0.08em] transition-all min-h-[40px] ${
                    active
                      ? 'bg-[#F06445] text-white font-medium shadow-md'
                      : 'bg-white/6 text-[#F5F2EB]/80 hover:bg-white/12 hover:text-white border border-white/10'
                  }`}
                >
                  {tab === 'All' ? 'All Concepts' : `${tab}s`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Showcase Grid: Left Selector Cards + Right Deep Script Inspector */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vertical Sample Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {visibleSamples.map((sample) => {
              const isSelected = sample.id === selected.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleSelect(sample)}
                  className={`group text-left rounded-[1.4rem] overflow-hidden relative aspect-[4/5] transition-all duration-300 border ${
                    isSelected
                      ? 'border-[#F06445] ring-2 ring-[#F06445]/40 -translate-y-1 shadow-[0_24px_50px_rgba(0,0,0,0.5)]'
                      : 'border-white/12 hover:border-white/30 hover:-translate-y-0.5'
                  }`}
                >
                  <img
                    src={sample.image}
                    alt={`${sample.brand} — ${sample.format} sample`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17191D] via-[#17191D]/30 to-[#17191D]/40" />

                  {/* Top metadata pills */}
                  <div className="relative z-10 p-4 flex items-center justify-between gap-2">
                    <span className="liquid-glass-subtle inline-flex items-center gap-1.5 font-body font-semibold text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full text-white">
                      {sample.format === 'Faceless Reel' ? (
                        <Film className="h-3 w-3 text-[#F06445]" />
                      ) : (
                        <Layers className="h-3 w-3 text-[#F06445]" />
                      )}
                      {sample.format}
                    </span>
                    <span className="liquid-glass-subtle font-body font-medium text-[11px] tabular-nums px-2.5 py-1 rounded-full text-white/90">
                      {sample.durationOrSlides}
                    </span>
                  </div>

                  {/* Bottom hook & brand */}
                  <div className="absolute inset-x-4 bottom-4 z-10">
                    <div className="flex items-center justify-between text-[11px] font-body font-semibold uppercase tracking-[0.1em] text-[#F06445]">
                      <span>{sample.category}</span>
                      {isSelected && <span className="text-white">Inspecting →</span>}
                    </div>
                    <h3 className="mt-1 font-display font-bold text-xl text-white">
                      {sample.brand}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#F5F2EB]/85 line-clamp-2 leading-relaxed">
                      {sample.hook}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Script & Storyboard Breakdown Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-[1.5rem] bg-[#202329] border border-white/12 p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/10">
              <div>
                <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#F06445]">
                  Script &amp; Angle Breakdown
                </p>
                <h3 className="mt-1 font-display font-bold text-2xl text-white">
                  {selected.brand}
                </h3>
              </div>
              <span className="font-body font-medium text-[11px] tabular-nums px-3 py-1.5 rounded-full bg-white/8 text-[#F5F2EB]/90 border border-white/10">
                {selected.durationOrSlides}
              </span>
            </div>

            {/* Hook Quote */}
            <div className="mt-5 rounded-2xl bg-[#17191D] border border-white/8 p-4">
              <div className="flex items-center gap-2 font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#747A82]">
                <FileText className="h-3.5 w-3.5 text-[#F06445]" />
                Opening Hook
              </div>
              <p className="mt-2 font-serif italic text-xl sm:text-2xl text-white leading-snug">
                {selected.hook}
              </p>
              <p className="mt-2 text-xs text-[#F5F2EB]/65">{selected.objective}</p>
            </div>

            {/* Beat-by-beat script OR interactive carousel deck */}
            {selected.carouselSlides ? (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-body font-semibold text-[11px] uppercase tracking-[0.1em] text-[#747A82]">
                    Interactive Slide Preview
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous carousel slide"
                      onClick={() =>
                        setCarouselIdx((prev) =>
                          prev === 0
                            ? selected.carouselSlides!.length - 1
                            : prev - 1
                        )
                      }
                      className="h-8 w-8 rounded-full bg-white/8 hover:bg-white/16 flex items-center justify-center text-white transition-colors"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-body font-medium text-xs tabular-nums text-white/80 px-1.5">
                      {carouselIdx + 1} of {selected.carouselSlides.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Next carousel slide"
                      onClick={() =>
                        setCarouselIdx(
                          (prev) => (prev + 1) % selected.carouselSlides!.length
                        )
                      }
                      className="h-8 w-8 rounded-full bg-white/8 hover:bg-white/16 flex items-center justify-center text-white transition-colors"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F5F2EB] text-[#17191D] p-5 min-h-[146px] flex flex-col justify-between">
                  <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#F06445]">
                    {selected.carouselSlides[carouselIdx].heading}
                  </p>
                  <p className="mt-3 font-display font-bold text-lg leading-snug text-[#17191D]">
                    {selected.carouselSlides[carouselIdx].detail}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-3.5">
                {selected.scriptBeats.map((beat) => (
                  <div
                    key={beat.beat}
                    className="rounded-xl bg-white/[0.03] border border-white/8 p-3.5"
                  >
                    <div className="flex items-center justify-between font-body font-semibold text-[11px]">
                      <span className="text-[#F06445] uppercase tracking-[0.1em]">
                        {beat.beat}
                      </span>
                      <span className="text-[#747A82]">{beat.time}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#F5F2EB]/85 leading-relaxed">
                      {beat.line}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#F5F2EB]/65">{selected.metricsNote}</span>
              <a
                href="#book"
                className="inline-flex items-center gap-1.5 text-xs font-body font-semibold uppercase tracking-[0.08em] text-[#F06445] hover:text-white transition-colors"
              >
                Want scripts like this?
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
