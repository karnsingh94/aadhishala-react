import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, ChevronDown, School, Building2, Landmark } from 'lucide-react';
import { useModals } from '../context/ModalContext';
import { CONTACT_INFO } from '../data/siteData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/why-us', label: 'Why Us' },
  { to: '/onboarding', label: 'Onboarding' },
  { to: '/reviews', label: 'Reviews' },
];

const PANEL_LINKS = [
  { to: '/school-erp', label: 'School ERP', desc: 'K-12 & Public Schools', Icon: School },
  { to: '/college-erp', label: 'College ERP', desc: 'Degree & Autonomous Colleges', Icon: Building2 },
  { to: '/university-erp', label: 'University ERP', desc: 'Multi-Campus Universities', Icon: Landmark },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePanelsOpen, setMobilePanelsOpen] = useState(false);
  const { openBookDemo } = useModals();
  const { pathname } = useLocation();

  const isPanelActive = PANEL_LINKS.some((p) => p.to === pathname);
  const scrollTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Tier: Left Helpline | Center Logo | Right Action Buttons */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 grid grid-cols-2 lg:grid-cols-3 items-center gap-4">
          {/* Left: Helpline (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-700 shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Helpline
              </p>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                className="text-sm font-bold text-slate-900 hover:text-brand-700 transition-colors"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex lg:justify-center items-center">
            <Link
              to="/"
              className="flex items-center shrink-0"
              onClick={() => {
                setMobileOpen(false);
                scrollTop();
              }}
            >
              <img
                src="/aadishala-logo.png"
                alt="AADISHALA — First Step to Success"
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Right: Book Demo & Login Buttons (Desktop) + Mobile Menu Toggle */}
          <div className="flex justify-end items-center gap-3">
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openBookDemo}
                className="btn-brand-gradient text-white text-[14px] font-semibold px-6 py-2.5 rounded-full cursor-pointer"
              >
                Book Demo
              </button>
              <button
                type="button"
                onClick={() => window.open('https://api.aadishala.com/', '_blank', 'noopener,noreferrer')}
                className="btn-brand-gradient text-white text-[14px] font-semibold px-6 py-2.5 rounded-full cursor-pointer"
              >
                Login
              </button>
            </div>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Lower Bar: Deep Navy Navigation Bar with Left 3D Student, Center Routes + Panel Hover Dropdown, Right 3D School Bus */}
      <div className="hidden lg:block bg-[#1B3168] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          {/* Left: 3D Animated Student */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="animate-student-3d w-11 h-11 rounded-full overflow-hidden border-2 border-white/25 bg-[#1B3168] shadow-md">
              <img
                src="/nav-student-3d.jpg"
                alt="3D animated student"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-200/90 hidden xl:inline">
              Smart Campus
            </span>
          </div>

          {/* Center: Page Routes + Panels Hover Dropdown */}
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-center gap-1.5"
          >
            {NAV_LINKS.slice(0, 2).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={scrollTop}
                className={({ isActive }) =>
                  `px-4 py-1.5 rounded-full text-[13px] font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-white text-[#1B3168] shadow-xs'
                      : 'text-white/90 hover:text-white hover:bg-white/15'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Panels Hover Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className={`px-4 py-1.5 rounded-full text-[13px] font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1 cursor-pointer ${
                  isPanelActive
                    ? 'bg-white text-[#1B3168] shadow-xs'
                    : 'text-white/90 hover:text-white hover:bg-white/15'
                }`}
              >
                Panels
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </button>

              <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-68 z-50">
                <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-2 space-y-1">
                  {PANEL_LINKS.map(({ to, label, desc, Icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-brand-50 text-brand-700'
                            : 'hover:bg-slate-50 text-slate-800'
                        }`
                      }
                    >
                      <span className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="text-left">
                        <p className="text-sm font-bold leading-tight">{label}</p>
                        <p className="text-[11px] text-slate-500">{desc}</p>
                      </div>
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>

            {NAV_LINKS.slice(2).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-4 py-1.5 rounded-full text-[13px] font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-white text-[#1B3168] shadow-xs'
                      : 'text-white/90 hover:text-white hover:bg-white/15'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: 3D Animated School Bus */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300/90 hidden xl:inline">
              Live Bus GPS
            </span>
            <div className="animate-bus-3d w-12 h-11 rounded-xl overflow-hidden border-2 border-white/25 bg-[#1B3168] shadow-md">
              <img
                src="/nav-bus-3d.jpg"
                alt="3D animated school bus"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-brand-50/70 text-sm mb-2">
            <PhoneCall className="w-4 h-4 text-brand-700 shrink-0" />
            <span className="text-slate-500 font-medium">Helpline:</span>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
              className="font-bold text-slate-900"
            >
              {CONTACT_INFO.phone}
            </a>
          </div>

          {NAV_LINKS.slice(0, 2).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => {
                setMobileOpen(false);
                scrollTop();
              }}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive ? 'bg-[#1B3168] text-white' : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* Mobile Panels Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobilePanelsOpen((p) => !p)}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold ${
                isPanelActive ? 'bg-[#1B3168] text-white' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Panels (School / College / University)</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobilePanelsOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobilePanelsOpen && (
              <div className="pl-4 mt-1 space-y-1">
                {PANEL_LINKS.map(({ to, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2 rounded-lg text-sm font-medium ${
                        isActive ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {NAV_LINKS.slice(2).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive ? 'bg-[#1B3168] text-white' : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="pt-3 flex flex-col sm:flex-row gap-2.5 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBookDemo();
              }}
              className="btn-brand-gradient text-white text-center text-sm font-semibold px-5 py-2.5 rounded-full"
            >
              Book Demo
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.open('https://api.aadishala.com/', '_blank', 'noopener,noreferrer');
              }}
              className="btn-brand-gradient text-white text-center text-sm font-semibold px-5 py-2.5 rounded-full"
            >
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
