import { Check, ArrowRight, Layers } from 'lucide-react';
import { SOLUTIONS } from '../data/siteData';
import { useModals } from '../context/ModalContext';
import FadeInCard from '../components/FadeInCard';

const CARD_PALETTES = [
  { bg: 'bg-[#FF8E7E]', ring: 'ring-[#F9F7FD]' },
  { bg: 'bg-[#0044CC]', ring: 'ring-[#F9F7FD]' },
  { bg: 'bg-[#F5AE0B]', ring: 'ring-[#F9F7FD]' },
];

export default function Solutions() {
  const { openBookDemo } = useModals();

  return (
    <div className="bg-[#F9F7FD]">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" /> Powerful Software Modules
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Solutions Designed For{' '}
            <span className="text-brand-700">Schools, Colleges &amp; Universities</span>
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg">
            Explore all {SOLUTIONS.length} integrated modules of the Aadishala management system—built to streamline every academic, administrative, and financial workflow.
          </p>
        </div>
      </section>

      {/* Modules Grid — Matching Home Page Numbered Colored Cards */}
      <section className="py-18 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 items-stretch">
          {SOLUTIONS.map((mod, idx) => {
            const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
            const numLabel = String(idx + 1).padStart(2, '0');

            return (
              <FadeInCard key={mod.id} delay={(idx % 3) * 100} className="h-full">
                <div
                  className={`relative h-full rounded-[28px] ${palette.bg} text-white px-7 pt-14 pb-8 shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-center`}
                >
                  {/* Top-Center Numbered Circle */}
                  <div
                    className={`absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full ${palette.bg} ring-[6px] ${palette.ring} flex items-center justify-center text-xl font-extrabold text-white shadow-md`}
                  >
                    {numLabel}
                  </div>

                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wide mb-3">
                      {mod.category}
                    </span>
                    <h2 className="text-xl sm:text-[22px] font-bold mb-2.5">{mod.title}</h2>
                    <p className="text-sm text-white/95 leading-relaxed mb-5">{mod.summary}</p>

                    <ul className="space-y-2 border-t border-white/25 pt-4 text-left">
                      {mod.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-sm text-white/95">
                          <Check className="w-4 h-4 text-white mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 mt-6 border-t border-white/25">
                    <button
                      type="button"
                      onClick={openBookDemo}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white text-slate-900 font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors cursor-pointer shadow-xs"
                    >
                      Request module demo <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </FadeInCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
