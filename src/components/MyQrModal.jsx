import React, { useState } from 'react';
import { Check, Copy, Gift, ShieldCheck, X } from 'lucide-react';
import QrCodeCanvas from './QrCodeCanvas';

export default function MyQrModal({ customer, isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !customer) return null;

  const qrPayload = `SHREEANNA:${customer.phone}`;
  const unlocked = (customer.unlockedRewards || []).filter((r) => !r.redeemed);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(qrPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-qr-title"
    >
      <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#FFF9EC] border-t-4 sm:border-2 border-[#0F4A33] shadow-2xl overflow-hidden animate-fade-slide-up max-h-[92vh] overflow-y-auto">
        <div className="bg-[#0F4A33] text-white px-5 py-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#F5B90A] font-bold">
              Shree Anna Member Pass
            </p>
            <h2 id="my-qr-title" className="text-lg font-extrabold">
              {customer.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-full flex items-center justify-center text-white/90 hover:bg-white/10"
            aria-label="Close My QR"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 flex flex-col items-center text-center">
          <p className="text-xs text-[#53665C] mb-3">
            Show this QR code to Shree Anna staff at the billing counter to earn stamps & points or redeem rewards.
          </p>

          <QrCodeCanvas value={qrPayload} size={196} />

          <div className="mt-3 flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-white border border-[#E6DCC4] text-sm font-mono font-bold text-[#0F4A33]">
              {customer.phone}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] px-3 py-2 rounded-xl bg-[#0F4A33]/10 text-[#0F4A33] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#0F4A33]/15"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy QR ID'}
            </button>
          </div>

          <div className="w-full mt-4 rounded-2xl bg-white border border-[#E6DCC4] p-3.5 text-left">
            <div className="flex items-center justify-between text-xs font-bold text-[#53665C] mb-2">
              <span>POINTS BALANCE</span>
              <span className="text-[#0F4A33] text-sm">{customer.points} pts</span>
            </div>

            {unlocked.length > 0 ? (
              <div className="space-y-2 pt-2 border-t border-[#E6DCC4]">
                <p className="text-xs font-bold text-[#E8541F] flex items-center gap-1.5">
                  <Gift className="w-4 h-4" />
                  Unlocked Rewards ({unlocked.length}) — Staff will redeem
                </p>
                {unlocked.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-xl bg-[#FFEDE6] border border-[#E8541F]/30 px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-extrabold text-[#1B2A22]">{r.title}</div>
                      <div className="text-[11px] text-[#53665C]">{r.subtitle}</div>
                    </div>
                    <span className="shrink-0 text-[10px] font-bold uppercase px-2 py-1 rounded-full bg-white text-[#E8541F]">
                      Ready
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="pt-2 border-t border-[#E6DCC4] flex items-center gap-2 text-xs text-[#53665C]">
                <ShieldCheck className="w-4 h-4 text-[#0F4A33] shrink-0" />
                <span>Staff verifies every visit at the counter.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
