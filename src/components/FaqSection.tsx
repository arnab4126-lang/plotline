import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../config/site';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#F5F2EB] text-[#17191D] py-24 sm:py-32 border-t border-[#D5D0C5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left sticky intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-body font-semibold text-xs tracking-[0.14em] uppercase text-[#F06445] mb-4">
              06 · FAQ
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[0.96] tracking-[-0.03em] text-[#17191D]">
              Straight answers,{' '}
              <span className="font-serif italic font-normal text-[#F06445]">
                zero fluff.
              </span>
            </h2>
            <p className="mt-4 text-[15px] text-[#535962] leading-relaxed">
              Still wondering if faceless production fits your Shopify catalog or current
              stage? Bring your store link to the free 20-minute audit and we’ll walk
              through it live.
            </p>
          </div>

          {/* Right accordion */}
          <div className="lg:col-span-8 divide-y divide-[#D5D0C5] border-y border-[#D5D0C5]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5 sm:py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-start justify-between gap-6 text-left group min-h-[44px]"
                  >
                    <span className="font-display font-bold text-lg sm:text-xl text-[#17191D] group-hover:text-[#F06445] transition-colors">
                      {item.question}
                    </span>
                    <span
                      className={`mt-0.5 h-8 w-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#17191D] border-[#17191D] text-white'
                          : 'border-[#CBC6BB] text-[#17191D] group-hover:border-[#17191D]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-4 pr-10 text-[15.5px] text-[#4B5058] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
