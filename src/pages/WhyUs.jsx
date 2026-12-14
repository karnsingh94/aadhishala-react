import { ShieldCheck, Check, X, Award, ArrowRight } from 'lucide-react';
import { WHY_US_PILLARS, COMPARISON_ROWS } from '../data/siteData';
import { useModals } from '../context/ModalContext';

export default function WhyUs() {
  const { openBookDemo } = useModals();
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-surface-light border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" /> The Aadishala Advantage
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Why 450+ Schools Choose Aadishala
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl text-base sm:text-lg">
            Legacy school software is clunky, slow to deploy, and hard for teachers. Aadishala is engineered for speed, clarity, and effortless adoption.
          </p>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {WHY_US_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs flex gap-5"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 font-extrabold flex items-center justify-center shrink-0">
                0{idx + 1}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">{pillar.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-surface-light py-14 lg:py-18 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Aadishala vs. Legacy School ERPs
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              See what sets a modern cloud-first platform apart.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="grid grid-cols-12 bg-surface-dark text-white text-xs sm:text-sm font-bold px-6 py-4">
              <div className="col-span-6">Capability</div>
              <div className="col-span-3 text-center">AADISHALA</div>
              <div className="col-span-3 text-center text-slate-400">Legacy ERP</div>
            </div>

            <div className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.feature} className="grid grid-cols-12 items-center px-6 py-4 text-sm">
                  <div className="col-span-6 font-medium text-slate-800">{row.feature}</div>
                  <div className="col-span-3 flex justify-center">
                    <span className="w-7 h-7 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="col-span-3 flex justify-center">
                    {row.legacy ? (
                      <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center">
                        <Check className="w-4 h-4" />
                      </span>
                    ) : (
                      <span className="w-7 h-7 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
                        <X className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={openBookDemo}
              className="btn-brand-gradient text-white font-semibold px-7 py-3.5 rounded-full inline-flex items-center gap-2 text-sm cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              See It Live With Your School Data
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
