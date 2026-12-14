import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  BookOpen,
  Sparkles,
  PhoneCall,
  Award,
} from 'lucide-react';
import { PLATFORM_STATS, BANKING_PARTNERS, TESTIMONIALS, CONTACT_INFO, SOLUTIONS } from '../data/siteData';
import { useModals } from '../context/ModalContext';
import AnimatedCounter from '../components/AnimatedCounter';
import FadeInCard from '../components/FadeInCard';
import HeroAnimatedBg from '../components/HeroAnimatedBg';
import LoopingWordText from '../components/LoopingWordText';

const PANEL_CARDS = [
  {
    num: '01',
    title: 'School ERP Panel',
    description:
      'Dashboard, Student & Teacher Management, Classes & Sections, Attendance, Fees, Homework, Transport Live Map, Library, and Certificates.',
    to: '/school-erp',
    bgClass: 'bg-[#FF8E7E]',
    badgeBg: 'bg-[#FF8E7E]',
    stagger: '',
  },
  {
    num: '02',
    title: 'College ERP Panel',
    description:
      'Student & Faculty records, Subject & Timetable Management, Attendance & Leave, Fees & Discounts, Examinations, Online MCQ, and Live Classes.',
    to: '/college-erp',
    bgClass: 'bg-[#0044CC]',
    badgeBg: 'bg-[#0044CC]',
    stagger: 'md:translate-y-8',
  },
  {
    num: '03',
    title: 'University ERP Panel',
    description:
      'Academic Year & Session records, Staff & Payroll Management, Online MCQ & Examinations, Live Classes, Centralized Reports, and Payment API.',
    to: '/university-erp',
    bgClass: 'bg-[#F5AE0B]',
    badgeBg: 'bg-[#F5AE0B]',
    stagger: '',
  },
];

export default function Home() {
  const { openBookDemo } = useModals();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div>
      {/* Hero Section — Animated Canvas Background + Stars + 3D Young-Adult & Campus Visual */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/75 via-white to-white border-b border-slate-200/70">
        <HeroAnimatedBg />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="animate-hero-text inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider shadow-xs">
              <GraduationCap className="w-4 h-4" />
              School • College • University ERP
            </span>

            <h1 className="animate-hero-text-delay-1 text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              <span className="block sm:whitespace-nowrap">Run Your Entire Campus From</span>
              <span className="block mt-1 min-h-[1.2em]">
                <LoopingWordText text="One Intelligent Platform" />
              </span>
            </h1>

            <p className="animate-hero-text-delay-2 text-lg text-slate-600 leading-relaxed max-w-2xl">
              AADISHALA unifies School, College, and University operations across {SOLUTIONS.length} integrated modules—covering Admissions, Fees, Attendance, Examinations, Faculty & Staff, Online MCQ, Live Lectures, Transport, Library, and Super Admin Governance.
            </p>

            <div className="animate-hero-text-delay-2 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={openBookDemo}
                className="btn-brand-gradient text-white font-semibold px-7 py-3.5 rounded-full inline-flex items-center gap-2 text-sm sm:text-base cursor-pointer"
              >
                Book a Free Live Demo
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/solutions"
                className="px-7 py-3.5 rounded-full border border-slate-300 bg-white/90 text-slate-800 font-semibold hover:border-brand-700 hover:text-brand-700 transition-colors text-sm sm:text-base"
              >
                Explore All Modules
              </Link>
            </div>

            <div className="animate-hero-text-delay-2 pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-700" /> 7-Day Guided Setup
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-700" /> Zero-Downtime Data Migration
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-700" /> Web + iOS + Android
              </span>
            </div>
          </div>

          {/* Right 3D Animated Young-Adult Students & Campus Visual */}
          <div
            className="lg:col-span-6 flex justify-center"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
          >
            <div
              className="relative w-full max-w-lg transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-500/20 via-brand-100/40 to-sky-200/30 blur-2xl pointer-events-none" />

              <div className="relative animate-float-3d rounded-3xl overflow-hidden border border-brand-100 bg-white shadow-2xl">
                <img
                  src="/hero-campus-3d.jpg"
                  alt="3D illustration of college, university, and school learners on a smart digital campus"
                  className="w-full h-auto object-cover block"
                />

                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3.5 py-2 rounded-full shadow-lg border border-brand-100 flex items-center gap-2 text-xs font-bold text-slate-800">
                  <BookOpen className="w-4 h-4 text-brand-700" />
                  K-12 • College • University
                </div>

                <div className="absolute bottom-4 right-4 bg-surface-dark/95 backdrop-blur text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-xs font-semibold">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Smart Campus Ecosystem
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip — Animated Counters */}
      <section className="bg-surface-dark text-white py-11">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
          {PLATFORM_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="text-sm text-slate-300 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 ERP Panels Section — Staggered Numbered Colored Cards */}
      <section className="relative overflow-hidden bg-[#F9F7FD] py-20 lg:py-24 border-b border-slate-200/80">
        <svg
          className="hidden md:block absolute top-1/2 left-0 w-full -translate-y-4 pointer-events-none"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 95 C 320 40, 620 135, 920 90 C 1150 55, 1320 75, 1440 50"
            stroke="#F4A596"
            strokeWidth="2"
            strokeOpacity="0.65"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-sm font-bold text-amber-500 underline decoration-brand-200 decoration-4 underline-offset-4 mb-3">
              Three Dedicated ERP Panels
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-tight">
              Built For Every{' '}
              <span className="text-brand-700">Academic</span> Institution
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Choose the dedicated ERP panel tailored to your institution—School, College, or Multi-Campus University.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9 items-start md:pb-10">
            {PANEL_CARDS.map((card, idx) => (
              <FadeInCard key={card.num} delay={idx * 140} className={card.stagger}>
                <Link
                  to={card.to}
                  className={`block relative rounded-[28px] ${card.bgClass} text-white px-7 pt-14 pb-10 text-center shadow-xl hover:-translate-y-1.5 transition-transform duration-300`}
                >
                  <div
                    className={`absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full ${card.badgeBg} ring-[6px] ring-[#F9F7FD] flex items-center justify-center text-xl font-extrabold text-white shadow-md`}
                  >
                    {card.num}
                  </div>

                  <h3 className="text-xl sm:text-[22px] font-bold mb-3">{card.title}</h3>
                  <p className="text-sm text-white/95 leading-relaxed mb-5">{card.description}</p>
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-slate-900 text-xs font-bold">
                    Explore Panel <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </FadeInCard>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:underline"
            >
              View all {SOLUTIONS.length} integrated modules <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Banking & Payment Gateway Partners Section (Above Trusted By Educators) */}
      <section className="bg-brand-50/50 py-16 lg:py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInCard direction="down" className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-brand-100 text-xs font-bold uppercase tracking-wider text-brand-700 shadow-xs">
              <Award className="w-4 h-4" />
              Our Banking &amp; PG Partners
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">
              Trusted <span className="text-brand-700">Banking &amp; Payment</span>{' '}
              Gateway Partners
            </h2>
          </FadeInCard>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {BANKING_PARTNERS.map((partner, idx) => (
              <FadeInCard key={partner.name} delay={idx * 90}>
                <div className="h-28 rounded-2xl bg-white border border-brand-100 shadow-sm hover:shadow-lg hover:border-brand-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center p-4">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-16 w-auto max-w-full object-contain"
                  />
                </div>
              </FadeInCard>
            ))}
          </div>
        </div>
      </section>

      {/* Anonymous Reviews Section — Top-Down Heading + Left/Right Sliding Cards */}
      <section className="bg-white py-16 lg:py-20 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInCard direction="down" className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Trusted By Educators
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Campus Impact & Reviews
            </h2>
          </FadeInCard>

          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.slice(0, 2).map((t, idx) => (
              <FadeInCard
                key={t.metric}
                direction={idx === 0 ? 'left' : 'right'}
                delay={140}
              >
                <div className="h-full rounded-2xl border border-slate-200 bg-surface-light p-7 flex flex-col justify-between gap-5 hover:shadow-md transition-shadow">
                  <p className="text-slate-700 leading-relaxed text-base">“{t.quote}”</p>
                  <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
                    <span className="px-3.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold">
                      {t.metric}
                    </span>
                  </div>
                </div>
              </FadeInCard>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/reviews"
              className="text-sm font-semibold text-brand-700 hover:underline inline-flex items-center gap-1.5"
            >
              Read all reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-brand-800 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-brand-100 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> Ready to modernize your campus?
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Launch Aadishala in Just 7 Working Days
            </h2>
            <p className="text-brand-100 text-sm sm:text-base">
              Call us directly at {CONTACT_INFO.phone} or book a personalized 30-minute walkthrough.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <button
              type="button"
              onClick={openBookDemo}
              className="bg-white text-brand-800 hover:bg-brand-50 font-bold px-7 py-3.5 rounded-full text-sm transition-colors cursor-pointer"
            >
              Book Demo
            </button>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
              className="border border-white/40 hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-full text-sm inline-flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4" /> Call Sales
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
