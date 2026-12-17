import { FOUNDERS } from '../config/site';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#EBE6DB] text-[#17191D] py-24 sm:py-32 border-t border-[#D5D0C5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-[#D5D0C5]">
          <div className="lg:col-span-7">
            <p className="font-body font-semibold text-xs tracking-[0.14em] uppercase text-[#F06445] mb-4">
              07 · Behind Plotline
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.8rem] leading-[0.96] tracking-[-0.03em] text-[#17191D]">
              Your feed stays faceless.{' '}
              <span className="font-serif italic font-normal text-[#F06445]">
                We don’t.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#4B5058] leading-relaxed">
              Even when your videos put the product in the spotlight, you still want to know
              the real people building your calendar. Plotline is run directly by the two
              of us — no junior account managers, no outsourced mystery teams.
            </p>
          </div>
        </div>

        {/* Two-Founder Asymmetric Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {FOUNDERS.map((founder, idx) => (
            <article
              key={founder.name}
              className="rounded-[1.6rem] bg-[#F5F2EB] border border-[#D5D0C5] p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  {/* Editorial avatar frame — swap with real founder photo anytime */}
                  <div className="flex items-center gap-4">
                    <div
                      className={`h-16 w-16 rounded-2xl flex items-center justify-center font-display font-extrabold text-xl tracking-tight shrink-0 ${
                        idx === 0
                          ? 'bg-[#17191D] text-[#F5F2EB]'
                          : 'bg-[#F06445] text-white'
                      }`}
                    >
                      {founder.initials}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl text-[#17191D]">
                        {founder.name}
                      </h3>
                      <p className="text-sm font-medium text-[#F06445]">{founder.role}</p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-block font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#747A82]">
                    0{idx + 1} · Co-Founder
                  </span>
                </div>

                <p className="mt-6 text-[15.5px] text-[#4B5058] leading-relaxed">
                  {founder.bio}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#D5D0C5] flex items-center justify-between gap-3">
                <span className="font-body font-semibold text-[11px] uppercase tracking-[0.1em] text-[#747A82]">
                  {founder.focus}
                </span>
                <img
                  src="/brand/plotline-mark.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-auto opacity-75"
                />
              </div>
            </article>
          ))}
        </div>

        {/* Brand Voice Strip from plotline-brand-identity.svg */}
        <div className="mt-10 rounded-2xl bg-[#17191D] text-[#F5F2EB] px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em]">
            Strategic. Creative. Reliable.
          </p>
          <p className="text-sm text-[#F5F2EB]/75 max-w-xl">
            We turn ideas into impactful content and smart systems — helping e-commerce
            brands grow with purpose, creativity, and clarity.
          </p>
        </div>
      </div>
    </section>
  );
}
