import { Link } from 'react-router-dom';
import { Check, ArrowRight, Layers, School, Building2, Landmark } from 'lucide-react';
import { ERP_PANELS } from '../data/siteData';
import { useModals } from '../context/ModalContext';
import FadeInCard from '../components/FadeInCard';

const PANEL_ICONS = {
  school: School,
  college: Building2,
  university: Landmark,
};

const CARD_PALETTES = [
  { bg: 'bg-[#FF8E7E]', ring: 'ring-[#F9F7FD]' },
  { bg: 'bg-[#0044CC]', ring: 'ring-[#F9F7FD]' },
  { bg: 'bg-[#F5AE0B]', ring: 'ring-[#F9F7FD]' },
  { bg: 'bg-[#0EA5E9]', ring: 'ring-[#F9F7FD]' },
];

export default function ErpPanelPage({ panelKey }) {
  const panel = ERP_PANELS[panelKey];
  const Icon = PANEL_ICONS[panelKey] || Layers;
  const { openBookDemo } = useModals();

  return (
    <div className="bg-[#F9F7FD]">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 py-14 lg:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Icon className="w-4 h-4" /> {panel.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            {panel.title}
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            {panel.subtitle}
          </p>

          {/* Switch Between the 3 Panels */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {Object.entries(ERP_PANELS).map(([key, item]) => (
              <Link
                key={key}
                to={item.slug}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  key === panelKey
                    ? 'bg-brand-700 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-brand-500 hover:text-brand-700'
                }`}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-18 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-x-8 gap-y-14 items-stretch">
          {panel.modules.map((mod, idx) => {
            const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
            const numLabel = String(idx + 1).padStart(2, '0');

            return (
              <FadeInCard key={mod.title} delay={(idx % 2) * 120} className="h-full">
                <div
                  className={`relative h-full rounded-[28px] ${palette.bg} text-white px-7 pt-14 pb-8 shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-center`}
                >
                  <div
                    className={`absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full ${palette.bg} ring-[6px] ${palette.ring} flex items-center justify-center text-xl font-extrabold text-white shadow-md`}
                  >
                    {numLabel}
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold mb-2.5">{mod.title}</h2>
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

                  <div className="pt-5 mt-6 border-t border-white/25 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={openBookDemo}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white text-slate-900 font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors cursor-pointer shadow-xs"
                    >
                      Book {panel.title} Demo <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => window.open('https://api.aadishala.com/', '_blank', 'noopener,noreferrer')}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white/20 text-white font-semibold text-xs sm:text-sm hover:bg-white/30 transition-colors cursor-pointer"
                    >
                      Portal Login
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
