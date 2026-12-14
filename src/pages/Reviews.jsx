import { Star, Quote, ArrowRight } from 'lucide-react';
import { TESTIMONIALS, PLATFORM_STATS } from '../data/siteData';
import { useModals } from '../context/ModalContext';
import AnimatedCounter from '../components/AnimatedCounter';
import FadeInCard from '../components/FadeInCard';

export default function Reviews() {
  const { openBookDemo } = useModals();

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-surface-light border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 fill-brand-700" /> 4.9 / 5 Average Rating
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Verified Campus Reviews
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl text-base sm:text-lg">
            See how schools, colleges, and universities streamline daily operations and improve campus satisfaction with Aadishala.
          </p>
        </div>
      </section>

      {/* Metrics Row */}
      <section className="bg-surface-dark text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
          {PLATFORM_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-extrabold tabular-nums">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="text-sm text-slate-300 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Grid — Only Review Text & Metric (No Names) */}
      <section className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <FadeInCard key={item.metric} delay={(idx % 2) * 120} className="h-full">
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-xs flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, starIdx) => (
                        <Star key={starIdx} className="w-4 h-4 fill-amber-500" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-brand-100" />
                  </div>
                  <p className="text-slate-700 leading-relaxed text-base">“{item.quote}”</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                  <span className="px-3.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold">
                    {item.metric}
                  </span>
                </div>
              </article>
            </FadeInCard>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={openBookDemo}
            className="btn-brand-gradient text-white font-semibold px-7 py-3.5 rounded-full inline-flex items-center gap-2 text-sm cursor-pointer"
          >
            Join 450+ Partner Campuses <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
