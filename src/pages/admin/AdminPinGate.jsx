import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Delete, Lock, ShieldCheck } from 'lucide-react';
import BrandLogo from '../../components/BrandLogo';
import { verifyAdminPin } from '../../data/store';

export default function AdminPinGate({ onAuthenticated }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const submitPin = async (candidate) => {
    const val = candidate ?? pin;
    if (!val) {
      setError('Enter your 4-digit staff PIN.');
      return;
    }
    setChecking(true);
    setError('');
    try {
      const ok = await verifyAdminPin(val);
      if (ok) {
        onAuthenticated();
      } else {
        setError('Incorrect PIN. Please try again.');
        setPin('');
      }
    } finally {
      setChecking(false);
    }
  };

  const handleDigit = (d) => {
    setError('');
    if (pin.length >= 6) return;
    const next = pin + d;
    setPin(next);
  };

  const handleBackspace = () => {
    setError('');
    setPin((p) => p.slice(0, -1));
  };

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="min-h-screen bg-[#FFF9EC] flex flex-col justify-between max-w-md mx-auto shadow-xl border-x border-[#E6DCC4]/60">
      <header className="bg-[#0F4A33] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#F5B90A]">
        <BrandLogo size="sm" onBadge />
        <Link
          to="/"
          className="min-h-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-[#F5B90A] inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          Customer App
        </Link>
      </header>

      <main className="flex-1 px-5 py-6 flex flex-col justify-center">
        <div className="bg-white rounded-3xl border border-[#E6DCC4] p-6 shadow-sm text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-[#0F4A33]/10 text-[#0F4A33] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>

          <div>
            <h1 className="text-xl font-black text-[#1B2A22]">Staff & Admin PIN</h1>
            <p className="text-xs text-[#53665C] mt-1">
              Authorized Shree Anna staff only. Default demo PIN: <strong className="text-[#0F4A33]">1234</strong>
            </p>
          </div>

          {/* PIN Dots / Input */}
          <div className="flex justify-center">
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pin}
              onChange={(e) => {
                setError('');
                setPin(e.target.value.replace(/\D/g, '').slice(0, 6));
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitPin(pin);
              }}
              placeholder="••••"
              aria-label="Enter staff PIN"
              className="w-44 min-h-[48px] text-center text-2xl tracking-[0.4em] font-black rounded-2xl bg-[#FFF9EC] border-2 border-[#E6DCC4] text-[#0F4A33] focus:outline-none focus:border-[#0F4A33]"
            />
          </div>

          {error && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700" role="alert">
              {error}
            </div>
          )}

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-2.5 max-w-[260px] mx-auto">
            {digits.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => handleDigit(d)}
                className="min-h-[48px] rounded-2xl bg-[#FFF9EC] hover:bg-[#FEF3C7] active:scale-95 border border-[#E6DCC4] text-lg font-extrabold text-[#1B2A22] transition-all"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setPin('');
                setError('');
              }}
              className="min-h-[48px] rounded-2xl bg-stone-100 hover:bg-stone-200 text-xs font-bold text-[#53665C]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => handleDigit('0')}
              className="min-h-[48px] rounded-2xl bg-[#FFF9EC] hover:bg-[#FEF3C7] active:scale-95 border border-[#E6DCC4] text-lg font-extrabold text-[#1B2A22] transition-all"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              className="min-h-[48px] rounded-2xl bg-stone-100 hover:bg-stone-200 text-[#53665C] flex items-center justify-center"
              aria-label="Backspace"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            disabled={checking}
            onClick={() => submitPin(pin)}
            className="w-full min-h-[48px] rounded-2xl bg-[#0F4A33] hover:bg-[#0A3424] text-[#F5B90A] font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <ShieldCheck className="w-5 h-5" />
            {checking ? 'Verifying...' : 'Unlock Staff Portal'}
          </button>
        </div>
      </main>

      <footer className="px-5 py-4 text-center text-[11px] text-[#53665C]">
        Shree Anna Counter & Loyalty Management
      </footer>
    </div>
  );
}
