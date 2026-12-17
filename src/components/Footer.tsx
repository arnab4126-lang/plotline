import { SITE_CONFIG } from '../config/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111317] text-[#F5F2EB] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-3">
          <a href="#hero" aria-label="Plotline home" className="inline-flex items-center">
            <img
              src="/brand/plotline-logo-dark.svg"
              alt="Plotline"
              className="h-6 w-auto"
            />
          </a>
          <p className="text-sm text-[#747A82] max-w-sm">
            Strategy-first faceless content production for Shopify &amp; Instagram-first
            e-commerce brands.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#F5F2EB]/75">
          <a href="#problem" className="hover:text-white transition-colors">
            The Problem
          </a>
          <a href="#offer" className="hover:text-white transition-colors">
            14-Day Launch
          </a>
          <a href="#samples" className="hover:text-white transition-colors">
            Samples
          </a>
          <a href="#process" className="hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a
            href="#book"
            className="text-[#F06445] hover:text-white font-medium transition-colors"
          >
            Free Audit
          </a>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-body text-xs text-[#747A82]">
          <span>
            © {year} {SITE_CONFIG.brandName}. {SITE_CONFIG.tagline}
          </span>
          <span>14-Day Content Launch · Pay only if you approve the first 3 videos.</span>
        </div>
      </div>
    </footer>
  );
}
