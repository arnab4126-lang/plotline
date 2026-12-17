import { useState } from 'react';
import { ArrowUpRight, Calendar, Check, Clock, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

function getSafeExternalUrl(raw: string): string {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Fallback safely to anchor
  }
  return '#book';
}

const AUDIT_POINTS = [
  'Live 20-minute teardown of your Instagram grid & Shopify product angles',
  '3 custom faceless hook concepts you can use immediately — even if we never work together',
  'Clear confirmation of whether our 14-Day Content Launch fits your brand stage',
];

export function BookingSection() {
  const [copied, setCopied] = useState(false);
  const safeBookingUrl = getSafeExternalUrl(SITE_CONFIG.bookingUrl);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  return (
    <section
      id="book"
      className="relative bg-[#17191D] text-[#F5F2EB] py-24 sm:py-32 overflow-hidden film-grain"
    >
      {/* Hero-echo horizon atmosphere for a cohesive full-circle finish */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-cover bg-bottom opacity-35"
        style={{ backgroundImage: "url('/assets/hero-backdrop.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-b from-[#17191D] via-[#17191D]/78 to-[#17191D]/95"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Pitch */}
          <div className="lg:col-span-6">
            <p className="font-body font-semibold text-xs tracking-[0.14em] uppercase text-[#F06445] mb-4">
              08 · Free Content Audit
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[4rem] leading-[0.95] tracking-[-0.03em] text-white">
              Ready to hand off{' '}
              <span className="font-serif italic font-normal text-[#F06445]">
                next month’s content?
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#F5F2EB]/82 leading-relaxed">
              Book a free 20-minute content audit directly on our calendar. No pushy sales
              script — just two founders looking at your store and showing you the fastest
              way to turn your feed into a consistent sales channel.
            </p>

            <ul className="mt-8 space-y-3.5">
              {AUDIT_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] text-[#F5F2EB]/90">
                  <span className="mt-0.5 h-5 w-5 rounded-full bg-[#F06445]/20 flex items-center justify-center shrink-0">
                    <Check className="h-3.5 w-3.5 text-[#F06445]" strokeWidth={2.6} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Cal.com / Calendly Interactive Card */}
          <div className="lg:col-span-6">
            <div className="liquid-glass rounded-[1.8rem] p-7 sm:p-9">
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/12">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-2xl bg-[#F06445] flex items-center justify-center text-white shrink-0">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white">
                      Free E-Commerce Content Audit
                    </h3>
                    <p className="font-body font-medium text-xs text-[#F5F2EB]/72 mt-0.5 flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-[#F06445]" />
                      20 min · Google Meet or Zoom · Cal.com
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex shrink-0 whitespace-nowrap font-body font-semibold text-[11px] uppercase tracking-[0.1em] px-3 py-1 rounded-full bg-[#F06445]/18 text-[#F06445] border border-[#F06445]/35">
                  {SITE_CONFIG.foundingSpotsLeft} Founding Spots Left
                </span>
              </div>

              {/* Clean summary tiles */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-black/30 border border-white/10 p-4">
                  <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#747A82]">
                    Founding Sprint
                  </p>
                  <p className="mt-1 font-display font-bold text-lg text-white">
                    {SITE_CONFIG.pricing.foundingRange} one-time
                  </p>
                  <p className="text-xs text-[#F5F2EB]/70 mt-0.5">
                    First 3 brands ($800–$1k standard)
                  </p>
                </div>
                <div className="rounded-2xl bg-black/30 border border-white/10 p-4">
                  <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#747A82]">
                    Risk Reversal
                  </p>
                  <p className="mt-1 font-display font-bold text-lg text-white">
                    Day 5 Approval Gate
                  </p>
                  <p className="text-xs text-[#F5F2EB]/70 mt-0.5">
                    Pay only if you approve 1st 3 videos
                  </p>
                </div>
              </div>

              {/* Primary Cal.com / Calendly CTA */}
              <a
                href={safeBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 w-full liquid-glass-strong rounded-full px-6 py-4 text-base font-semibold text-white inline-flex items-center justify-center gap-2.5"
              >
                Pick a time on Cal.com
                <ArrowUpRight className="h-5 w-5" strokeWidth={2.3} />
              </a>

              <p className="mt-3 text-center font-body text-xs text-[#F5F2EB]/65">
                Opens your scheduling link ({SITE_CONFIG.bookingUrl.replace('https://', '')})
              </p>

              {/* Direct Email Fallback */}
              <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-2 text-sm text-[#F5F2EB]/85 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#F06445]" />
                  {SITE_CONFIG.contactEmail}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-body font-medium bg-white/8 hover:bg-white/15 text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F06445]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
