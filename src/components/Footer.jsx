import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Building2, GraduationCap } from 'lucide-react';
import { CONTACT_INFO, SOLUTIONS } from '../data/siteData';
import { useModals } from '../context/ModalContext';

const POLICY_LINKS = [
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Refund Policy', path: '/refund-policy' },
  { label: 'Cancellation Policy', path: '/cancellation-policy' },
];

export default function Footer() {
  const { openBookDemo } = useModals();
  const handleLoginClick = () => {
    window.open('https://api.aadishala.com/', '_blank', 'noopener,noreferrer');
  };
  const scrollTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-brand-50 text-slate-700 overflow-hidden">
      {/* Top Gentle Wave Transition */}
      <div className="w-full overflow-hidden leading-none bg-white">
        <svg
          viewBox="0 0 1440 70"
          className="w-full h-10 sm:h-14 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,36 C240,72 480,0 720,36 C960,72 1200,0 1440,36 L1440,70 L0,70 Z"
            fill="#eef4ff"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        {/* Upper Row: Brand + Contact Us Card + College & University Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Brand Summary + Social Icons */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" onClick={scrollTop} className="inline-block">
              <img
                src="/aadishala-logo.png"
                alt="AADISHALA — First Step to Success"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              AADISHALA provides a unified, secure, and complete ERP ecosystem for Schools, Colleges, and Universities.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Instagram, label: 'Instagram' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="w-8 h-8 rounded-full border border-brand-100 bg-white flex items-center justify-center text-slate-600 hover:border-brand-700 hover:text-brand-700 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Two Info Cards: Exact Contact Us + School/College/University Panels */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
            {/* Contact Us Card (Exact Details from Photo) */}
            <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-xs space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Contact Us</h3>
                  <div className="w-12 h-0.5 bg-brand-700 mt-1.5 rounded-full" />
                </div>
                <span className="w-8 h-8 rounded-full bg-brand-700 text-white flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Email us for school, college & university software information and enquiries.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-brand-700 shrink-0" />
                  <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-brand-700 font-medium underline">
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-brand-700 shrink-0" />
                  <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-brand-700 font-medium underline">
                    {CONTACT_INFO.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-700 mt-0.5 shrink-0" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
              </ul>
            </div>

            {/* School, College & University ERP Card */}
            <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-xs space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900">ERP Panels</h3>
                  <div className="w-12 h-0.5 bg-brand-700 mt-1.5 rounded-full" />
                </div>
                <span className="w-8 h-8 rounded-full bg-brand-700 text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Dedicated management panels for every educational institution:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
                <li>
                  <Link to="/school-erp" className="hover:text-brand-700 transition-colors flex items-center justify-between">
                    <span>• School ERP Management</span>
                    <span className="text-brand-700 text-xs font-bold">Open →</span>
                  </Link>
                </li>
                <li>
                  <Link to="/college-erp" className="hover:text-brand-700 transition-colors flex items-center justify-between">
                    <span>• College ERP Management</span>
                    <span className="text-brand-700 text-xs font-bold">Open →</span>
                  </Link>
                </li>
                <li>
                  <Link to="/university-erp" className="hover:text-brand-700 transition-colors flex items-center justify-between">
                    <span>• University ERP Management</span>
                    <span className="text-brand-700 text-xs font-bold">Open →</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Dashed Divider */}
        <div className="my-10 border-t border-dashed border-brand-100" />

        {/* Lower 4-Column Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-sm font-bold text-slate-900">Quick Links</h4>
            <div className="w-8 h-0.5 bg-brand-700 mt-1.5 mb-4 rounded-full" />
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/" onClick={scrollTop} className="hover:text-brand-700 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-brand-700 transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="hover:text-brand-700 transition-colors">
                  Why Us
                </Link>
              </li>
              <li>
                <Link to="/onboarding" className="hover:text-brand-700 transition-colors">
                  Onboarding
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900">Institution Panels</h4>
            <div className="w-8 h-0.5 bg-brand-700 mt-1.5 mb-4 rounded-full" />
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/school-erp" className="hover:text-brand-700 transition-colors">
                  School ERP
                </Link>
              </li>
              <li>
                <Link to="/college-erp" className="hover:text-brand-700 transition-colors">
                  College ERP
                </Link>
              </li>
              <li>
                <Link to="/university-erp" className="hover:text-brand-700 transition-colors">
                  University ERP
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-brand-700 transition-colors">
                  All {SOLUTIONS.length} Modules
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900">Portals & Actions</h4>
            <div className="w-8 h-0.5 bg-brand-700 mt-1.5 mb-4 rounded-full" />
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={handleLoginClick}
                  className="hover:text-brand-700 transition-colors cursor-pointer"
                >
                  Admin Portal Login
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleLoginClick}
                  className="hover:text-brand-700 transition-colors cursor-pointer"
                >
                  Teacher Portal Login
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleLoginClick}
                  className="hover:text-brand-700 transition-colors cursor-pointer"
                >
                  Student / Parent Login
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openBookDemo}
                  className="hover:text-brand-700 transition-colors cursor-pointer"
                >
                  Book a Free Demo
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900">Contact Details</h4>
            <div className="w-8 h-0.5 bg-brand-700 mt-1.5 mb-4 rounded-full" />
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/reviews" className="hover:text-brand-700 transition-colors">
                  Campus Reviews
                </Link>
              </li>
              <li>
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-brand-700 transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-brand-700 transition-colors">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>{CONTACT_INFO.address}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Wavy Deep-Navy Copyright Bar */}
      <div className="relative bg-[#1B3168] pt-8 pb-6 text-white">
        <svg
          viewBox="0 0 1440 36"
          className="absolute -top-6 left-0 w-full h-7 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,18 Q60,0 120,18 T240,18 T360,18 T480,18 T600,18 T720,18 T840,18 T960,18 T1080,18 T1200,18 T1320,18 T1440,18 L1440,36 L0,36 Z"
            fill="#1B3168"
          />
        </svg>
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="shrink-0 text-left text-xs text-slate-200 sm:text-sm">
            Copyright © {new Date().getFullYear()}{' '}
            <span className="font-bold text-white">AADISHALA</span> All Rights Reserved.
          </p>

          <nav
            className="flex flex-wrap items-center justify-start gap-x-6 gap-y-3 md:justify-end"
            aria-label="Legal policies"
          >
            {POLICY_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={scrollTop}
                className="text-sm font-semibold text-slate-200 transition-colors hover:text-white hover:underline hover:underline-offset-4"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
