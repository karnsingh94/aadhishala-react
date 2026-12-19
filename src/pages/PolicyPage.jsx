import { CalendarDays, GraduationCap } from 'lucide-react';
import { policyPages } from '../data/policyData';

function PolicyBlock({ block }) {
  if (block.type === 'list') {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-8 text-slate-700 marker:text-brand-600">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  if (block.type === 'email') {
    return (
      <p className="mt-4 text-base leading-8 text-slate-700">
        <a
          href={`mailto:${block.address}`}
          className="font-bold text-brand-700 underline decoration-brand-300 underline-offset-4 transition-colors hover:text-brand-900"
        >
          {block.address}
        </a>
      </p>
    );
  }

  return <p className="mt-4 text-base leading-8 text-slate-700">{block.text}</p>;
}

export default function PolicyPage({ policyKey }) {
  const policy = policyPages[policyKey];

  if (!policy) return null;

  return (
    <div className="bg-white">
      <header className="relative overflow-hidden border-b border-brand-100 bg-gradient-to-br from-white via-brand-50 to-blue-100 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-4 py-2 text-sm font-bold text-brand-800 shadow-sm backdrop-blur">
            <GraduationCap className="h-4 w-4" />
            AADISHALA Legal
          </div>
          <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {policy.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            {policy.intro}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10 flex flex-col gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-5 text-sm font-semibold text-slate-700 sm:flex-row sm:items-center sm:gap-8">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-brand-700" />
            Effective Date: 01/08/2026
          </span>
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-brand-700" />
            Last Updated: 01/09/2026
          </span>
        </div>

        <article>
          {policy.sections.map((section) => (
            <section
              key={section.heading}
              className="border-b border-slate-200 py-8 first:pt-0 last:border-0 last:pb-0"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                {section.heading}
              </h2>
              {section.blocks.map((block, index) => (
                <PolicyBlock key={`${section.heading}-${index}`} block={block} />
              ))}
            </section>
          ))}
        </article>
      </main>
    </div>
  );
}
