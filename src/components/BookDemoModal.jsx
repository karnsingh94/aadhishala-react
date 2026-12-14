import { useState } from 'react';
import { X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useModals } from '../context/ModalContext';

export default function BookDemoModal() {
  const { activeModal, closeModal, markDemoSubmitted } = useModals();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({
    schoolName: '',
    yourName: '',
    mobile: '',
    email: '',
    requirement: '',
    message: '',
  });

  if (activeModal !== 'demo') return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/book-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const rawText = await res.text();
      let data = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText);
        } catch {
          data = {};
        }
      }

      if (!res.ok || !data.ok) {
        if (!rawText && res.status >= 500) {
          throw new Error(
            'Mail server is not running on port 5000. Run "npm run server" (or restart "npm run dev") and try again.'
          );
        }
        throw new Error(data.error || `Request failed (${res.status}). Please try again.`);
      }

      markDemoSubmitted();
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err.message || 'Unable to connect to the mail server. Make sure the server is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    closeModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Inquiry Sent</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Thank you, <span className="font-semibold text-slate-900">{form.yourName}</span>. Your inquiry has been emailed to our team and we will contact{' '}
              <span className="font-semibold text-slate-900">{form.mobile || form.email}</span> shortly regarding{' '}
              <span className="font-semibold text-slate-900">{form.schoolName}</span>.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn-brand-gradient text-white font-semibold px-7 py-2.5 rounded-full text-sm cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Contact Us</h2>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                School name
              </label>
              <input
                required
                type="text"
                name="schoolName"
                value={form.schoolName}
                onChange={handleChange}
                placeholder="Enter school name"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-brand-700 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Your name
              </label>
              <input
                required
                type="text"
                name="yourName"
                value={form.yourName}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-brand-700 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Mobile number
              </label>
              <input
                required
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-brand-700 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Email address
              </label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-brand-700 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Requirement
              </label>
              <select
                required
                name="requirement"
                value={form.requirement}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-brand-700 focus:ring-2 focus:ring-brand-100"
              >
                <option value="" disabled>
                  Select requirement
                </option>
                <option value="School ERP">School ERP</option>
                <option value="College ERP">College ERP</option>
                <option value="University ERP">University ERP</option>
                <option value="Complete Software Demo">Complete Software Demo</option>
                <option value="Pricing & Onboarding">Pricing & Onboarding</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Message
              </label>
              <textarea
                rows={3}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your school"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-brand-700 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-700 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-brand-gradient text-white font-bold py-3.5 rounded-xl text-sm sm:text-base cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? 'Sending Inquiry...' : 'Send Inquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
