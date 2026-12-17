import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'The Problem', href: '#problem' },
  { label: '14-Day Launch', href: '#offer' },
  { label: 'Samples', href: '#samples' },
  { label: 'How It Works', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'About', href: '#about' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.72);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-8 lg:px-14 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-7xl grid grid-cols-[auto_1fr_auto] items-center gap-4"
      >
        {/* Brand pill */}
        <a
          href="#hero"
          aria-label="Plotline home"
          className={`pointer-events-auto justify-self-start h-12 px-5 rounded-full inline-flex items-center transition-all duration-300 ${
            scrolledPastHero ? 'liquid-glass-nav' : 'liquid-glass'
          }`}
        >
          <img
            src="/brand/plotline-logo-dark.svg"
            alt="Plotline"
            className="h-6 w-auto select-none"
          />
        </a>

        {/* Desktop centered liquid-glass pill nav */}
        <div
          className={`hidden lg:flex pointer-events-auto justify-self-center items-center gap-1 p-1.5 rounded-full transition-all duration-300 ${
            scrolledPastHero ? 'liquid-glass-nav' : 'liquid-glass'
          }`}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-[13.5px] font-medium whitespace-nowrap text-white/90 hover:text-white transition-colors rounded-full hover:bg-white/8"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#book"
            className="ml-1.5 inline-flex items-center gap-1.5 whitespace-nowrap bg-[#F5F2EB] hover:bg-white text-[#17191D] rounded-full px-4 py-2 text-[13.5px] font-semibold transition-transform duration-200 hover:-translate-y-0.5"
          >
            Book a free audit
            <ArrowUpRight className="h-4 w-4 text-[#F06445]" strokeWidth={2.2} />
          </a>
        </div>

        {/* Right spacer on desktop / menu trigger on mobile */}
        <div className="justify-self-end flex items-center gap-2 pointer-events-auto">
          <a
            href="#book"
            className="lg:hidden inline-flex items-center gap-1 bg-[#F06445] text-white rounded-full px-3.5 py-2 text-xs font-semibold shadow-md"
          >
            Free audit
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden h-11 w-11 rounded-full liquid-glass inline-flex items-center justify-center text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <div className="hidden lg:block w-12 h-12" aria-hidden="true" />
        </div>
      </nav>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="lg:hidden pointer-events-auto mt-3 mx-auto max-w-md rounded-3xl liquid-glass-nav p-5">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-2xl text-base font-medium text-[#F5F2EB]/90 hover:text-white hover:bg-white/8 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#F06445] px-5 py-3.5 text-sm font-semibold text-white"
            >
              Book a free content audit
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
