import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Gift, QrCode, Sparkles, X } from 'lucide-react';

export default function CelebrationModal({ rewards = [], onClose, onShowQr }) {
  useEffect(() => {
    if (!rewards || rewards.length === 0) return;
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#0F4A33', '#F5B90A', '#E8541F', '#FFF9EC'],
      });
      const timer = setTimeout(() => {
        confetti({
          particleCount: 55,
          angle: 60,
          spread: 55,
          origin: { x: 0.1, y: 0.6 },
          colors: ['#0F4A33', '#F5B90A', '#E8541F'],
        });
        confetti({
          particleCount: 55,
          angle: 120,
          spread: 55,
          origin: { x: 0.9, y: 0.6 },
          colors: ['#0F4A33', '#F5B90A', '#E8541F'],
        });
      }, 280);
      return () => clearTimeout(timer);
    } catch {
      // ignore confetti failures in headless envs
    }
  }, [rewards]);

  if (!rewards || rewards.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reward-unlocked-title"
    >
      <div className="w-full max-w-sm rounded-3xl bg-[#FFF9EC] border-2 border-[#F5B90A] shadow-2xl overflow-hidden animate-fade-slide-up">
        <div className="bg-[#0F4A33] text-white px-5 py-5 relative text-center">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10"
            aria-label="Close celebration"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-14 h-14 mx-auto mb-2.5 rounded-full bg-[#F5B90A] text-[#0F4A33] flex items-center justify-center shadow-md">
            <Sparkles className="w-7 h-7" />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#F5B90A]">
            Reward Unlocked!
          </p>
          <h2 id="reward-unlocked-title" className="text-xl font-black mt-1">
            Congratulations! 🎉
          </h2>
        </div>

        <div className="p-5 space-y-3">
          {rewards.map((rew) => (
            <div
              key={rew.id}
              className="rounded-2xl bg-white border border-[#E8541F]/35 p-3.5 flex items-center gap-3 shadow-xs"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FFEDE6] text-[#E8541F] flex items-center justify-center shrink-0">
                <Gift className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="font-extrabold text-sm text-[#1B2A22]">{rew.title}</div>
                <div className="text-xs text-[#53665C] mt-0.5">{rew.subtitle}</div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={onShowQr}
            className="w-full min-h-[48px] rounded-2xl bg-[#E8541F] hover:bg-[#d14716] active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all px-4 py-3"
          >
            <QrCode className="w-5 h-5" />
            Show this to staff to redeem
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] rounded-xl text-[#0F4A33] font-semibold text-sm hover:bg-[#0F4A33]/5 transition-colors"
          >
            Save for later
          </button>
        </div>
      </div>
    </div>
  );
}
