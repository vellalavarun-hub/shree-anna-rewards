import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock, Sparkles, UserCheck } from 'lucide-react';
import BrandLogo from '../../components/BrandLogo';
import { normalizePhone } from '../../data/store';

export default function CustomerWelcome({ onLogin, onDemoLogin }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const cleanPhone = normalizePhone(phone);
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    try {
      setSubmitting(true);
      await onLogin({ name: name.trim(), phone: cleanPhone });
    } catch (err) {
      setError(err.message || 'Could not sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemo = async () => {
    setError('');
    try {
      setSubmitting(true);
      await onDemoLogin();
    } catch (err) {
      setError(err.message || 'Could not load demo customer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9EC] flex flex-col justify-between max-w-md mx-auto shadow-xl border-x border-[#E6DCC4]/60">
      {/* Menu-board style green header */}
      <header className="bg-[#0F4A33] text-white px-5 pt-7 pb-8 rounded-b-[2rem] shadow-md border-b-4 border-[#F5B90A]">
        <div className="flex items-start justify-between gap-3">
          <BrandLogo size="lg" showTagline onBadge />
          <Link
            to="/admin"
            className="min-h-[44px] px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-[#F5B90A] inline-flex items-center gap-1.5 transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            Staff
          </Link>
        </div>

        <div className="mt-6">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5B90A]/20 text-[#F5B90A] text-[11px] font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            SHREE ANNA LOYALTY CLUB
          </span>
          <h1 className="text-2xl font-black mt-2.5 leading-tight text-[#FFF9EC]">
            Eat wholesome millet tiffins. Earn free favourites!
          </h1>
          <p className="text-sm text-white/80 mt-2">
            Buy any tiffin item 5 times & get the 6th FREE, plus earn points on every ₹10 spent.
          </p>
        </div>
      </header>

      <main className="px-5 py-6 flex-1 space-y-5">
        {/* Quick Demo Button */}
        <div className="rounded-2xl bg-[#FEF3C7]/70 border-2 border-[#F5B90A] p-4 shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F4A33]">
              Owner & Live Demo
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#0F4A33] text-[#F5B90A]">
              Pre-loaded
            </span>
          </div>
          <p className="text-xs text-[#1B2A22]/80 mb-3">
            Try as <strong>Demo Customer</strong> (9999999999) — 3/5 Plain Dosa stamps & 80/100 points ready.
          </p>
          <button
            type="button"
            onClick={handleDemo}
            disabled={submitting}
            className="w-full min-h-[48px] rounded-xl bg-[#0F4A33] hover:bg-[#0A3424] active:scale-[0.99] text-[#F5B90A] font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition-all px-4"
          >
            <UserCheck className="w-5 h-5" />
            Demo customer (Quick Login)
          </button>
        </div>

        {/* Standard Customer Login */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-5 border border-[#E6DCC4] shadow-sm space-y-4">
          <div>
            <h2 className="text-base font-extrabold text-[#1B2A22]">Join or Sign In</h2>
            <p className="text-xs text-[#53665C] mt-0.5">
              No password or OTP needed — just your name & mobile number.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700" role="alert">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="cust-name" className="block text-xs font-bold text-[#1B2A22] mb-1.5">
              Your Name
            </label>
            <input
              id="cust-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Priya Sharma"
              className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-sm text-[#1B2A22] focus:outline-none focus:ring-2 focus:ring-[#0F4A33]"
            />
          </div>

          <div>
            <label htmlFor="cust-phone" className="block text-xs font-bold text-[#1B2A22] mb-1.5">
              10-Digit Mobile Number
            </label>
            <input
              id="cust-phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="e.g., 9876543210"
              className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-sm font-mono text-[#1B2A22] focus:outline-none focus:ring-2 focus:ring-[#0F4A33]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] rounded-xl bg-[#E8541F] hover:bg-[#d14716] active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all px-4"
          >
            {submitting ? 'Signing in...' : 'Continue to My Rewards'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </main>

      <footer className="px-5 py-4 text-center text-[11px] text-[#53665C]">
        100% Vegetarian Millet Tiffins • Demo Loyalty PWA
      </footer>
    </div>
  );
}
