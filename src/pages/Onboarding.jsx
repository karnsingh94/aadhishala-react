import { useState } from 'react';
import { Rocket, ChevronDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ONBOARDING_STEPS, ONBOARDING_FAQS } from '../data/siteData';
import { useModals } from '../context/ModalContext';

export default function Onboarding() {
  const [openFaq, setOpenFaq] = useState(0);
  const { openBookDemo } = useModals();

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-surface-light border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Rocket className="w-3.5 h-3.5" /> 7-Day Launch Blueprint
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Zero-Stress School Onboarding
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl text-base sm:text-lg">
            Switching ERPs shouldn’t disrupt your academic term. Our dedicated migration engineers handle everything from Excel cleanup to teacher training.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-14 lg:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {ONBOARDING_STEPS.map((step) => (
            <div
              key={step.day}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start shadow-xs"
            >
              <span className="px-4 py-2 rounded-xl bg-brand-700 text-white font-bold text-sm shrink-0">
                {step.day}
              </span>
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900">{step.title}</h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What We Migrate */}
      <section className="bg-surface-light py-14 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            Included In Every Onboarding Package
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Student & Guardian Master Records',
              'Historical Fee Balances & Receipts',
              'Class, Section & Subject Mapping',
              'Staff Profiles & Payroll Structures',
              'Custom School Logo & ID Card Design',
              '30-Day Post-Launch Hypercare Support',
            ].map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl border border-slate-200 px-4 py-3.5 flex items-center gap-3 text-sm font-medium text-slate-800"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-700 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 lg:py-18">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {ONBOARDING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 transition-transform shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={openBookDemo}
              className="btn-brand-gradient text-white font-semibold px-7 py-3.5 rounded-full inline-flex items-center gap-2 text-sm cursor-pointer"
            >
              Start Your 7-Day Onboarding <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
