import React from 'react';
import { Check, Gift } from 'lucide-react';

export default function StampCard({ itemName, stampsCount = 0, stampsNeeded = 5, unlockedCount = 0 }) {
  // When a reward is unlocked and the current next-card count is 0, display all 5 filled + glowing FREE circle
  const showFullUnlockedCard = unlockedCount > 0 && stampsCount === 0;
  const filledCount = showFullUnlockedCard ? stampsNeeded : Math.min(stampsCount, stampsNeeded);
  const remaining = Math.max(0, stampsNeeded - filledCount);

  return (
    <div className="bg-white rounded-2xl p-4 border border-[#E6DCC4] shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="min-w-0">
          <h3 className="font-bold text-[15px] text-[#1B2A22] truncate">{itemName}</h3>
          <p className="text-xs text-[#53665C] mt-0.5">
            {showFullUnlockedCard
              ? 'Card complete! Show My QR at counter for your FREE item.'
              : unlockedCount > 0
              ? `${unlockedCount} free ready to redeem • ${filledCount}/${stampsNeeded} on next card`
              : `${filledCount} of ${stampsNeeded} stamps • ${remaining} more for FREE`}
          </p>
        </div>
        {unlockedCount > 0 ? (
          <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#E8541F] text-white shadow-sm">
            <Gift className="w-3 h-3" />
            {unlockedCount} FREE
          </span>
        ) : (
          <span className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0F4A33]/10 text-[#0F4A33]">
            {filledCount}/{stampsNeeded}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {Array.from({ length: stampsNeeded }).map((_, idx) => {
          const isFilled = idx < filledCount;
          return (
            <div
              key={idx}
              style={{ animationDelay: `${idx * 45}ms` }}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                isFilled
                  ? 'bg-[#0F4A33] text-[#F5B90A] border-2 border-[#0F4A33] shadow-sm animate-stamp-pop'
                  : 'bg-[#FFF9EC] text-[#53665C]/60 border-2 border-dashed border-[#D8CBB0]'
              }`}
              aria-label={isFilled ? `Stamp ${idx + 1} earned` : `Stamp ${idx + 1} empty`}
            >
              {isFilled ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
            </div>
          );
        })}

        {/* 6th FREE Circle in Orange */}
        <div
          className={`w-10 h-10 rounded-full flex flex-col items-center justify-center text-[10px] font-black tracking-tight border-2 transition-all ${
            unlockedCount > 0
              ? 'bg-[#E8541F] text-white border-[#E8541F] animate-free-glow'
              : 'bg-[#FFEDE6] text-[#E8541F] border-[#E8541F]/60'
          }`}
          aria-label="6th item free reward"
        >
          <span>FREE</span>
        </div>
      </div>
    </div>
  );
}
