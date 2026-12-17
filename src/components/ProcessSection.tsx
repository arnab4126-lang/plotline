import { PROCESS_STEPS } from '../config/site';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative bg-[#F5F2EB] text-[#17191D] py-24 sm:py-32 border-t border-[#D5D0C5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        <div className="max-w-3xl">
          <p className="font-body font-semibold text-xs tracking-[0.14em] uppercase text-[#F06445] mb-4">
            04 · How It Works
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[4rem] leading-[0.95] tracking-[-0.03em] text-[#17191D]">
            From kickoff to a full month live{' '}
            <span className="font-serif italic font-normal text-[#F06445]">
              in 14 days.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#4B5058] leading-relaxed max-w-2xl">
            Our internal production system removes the back-and-forth that slows freelancers
            down. One short kickoff call on Day 1 — and we carry every single step from
            script to scheduled post.
          </p>
        </div>

        {/* Structured horizontal/vertical timeline */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => {
            const isApprovalGate = idx === 2;
            return (
              <div
                key={step.day}
                className={`rounded-[1.4rem] p-6 flex flex-col justify-between border transition-transform duration-200 hover:-translate-y-1 ${
                  isApprovalGate
                    ? 'bg-[#17191D] text-[#F5F2EB] border-[#17191D] shadow-xl'
                    : 'bg-white text-[#17191D] border-[#D5D0C5]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-body text-xs font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full ${
                        isApprovalGate
                          ? 'bg-[#F06445] text-white'
                          : 'bg-[#F5F2EB] text-[#F06445]'
                      }`}
                    >
                      {step.day}
                    </span>
                    <span
                      className={`font-body font-medium text-xs ${
                        isApprovalGate ? 'text-white/45' : 'text-[#747A82]'
                      }`}
                    >
                      Step 0{idx + 1}
                    </span>
                  </div>

                  <h3
                    className={`mt-6 font-display font-bold text-2xl leading-tight ${
                      isApprovalGate ? 'text-white' : 'text-[#17191D]'
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isApprovalGate ? 'text-[#F5F2EB]/82' : 'text-[#535962]'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>

                <div
                  className={`mt-7 pt-4 border-t font-body font-semibold text-[11px] uppercase tracking-[0.08em] ${
                    isApprovalGate
                      ? 'border-white/15 text-[#F06445]'
                      : 'border-[#EBE6DB] text-[#747A82]'
                  }`}
                >
                  Output: {step.output}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
