import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ChevronRight, Gift, QrCode, Sparkles, Tag, UtensilsCrossed } from 'lucide-react';
import StampCard from '../../components/StampCard';

export default function CustomerHome({ customer, rules, menu, offers, onOpenQr }) {
  const points = customer?.points || 0;
  const pointsNeeded = rules?.pointsNeeded || 100;
  const maxRewardValue = rules?.maxRewardValue || 60;
  const stampsNeeded = rules?.stampsNeeded || 5;
  const progressPct = Math.min(100, Math.round((points / pointsNeeded) * 100));
  const pointsRemaining = Math.max(0, pointsNeeded - points);

  const unlockedRewards = (customer?.unlockedRewards || []).filter((r) => !r.redeemed);

  // Build list of active stamp cards (items with >= 1 stamp OR an unredeemed stamp reward)
  const stampItemsMap = new Map();
  for (const [itemId, count] of Object.entries(customer?.stamps || {})) {
    if (count > 0) {
      const menuItem = menu.find((m) => m.id === itemId);
      if (menuItem) {
        stampItemsMap.set(itemId, {
          itemId,
          itemName: menuItem.name,
          stampsCount: count,
          unlockedCount: 0,
        });
      }
    }
  }
  for (const rew of unlockedRewards) {
    if (rew.type === 'stamp' && rew.itemId) {
      const existing = stampItemsMap.get(rew.itemId);
      if (existing) {
        existing.unlockedCount += 1;
      } else {
        stampItemsMap.set(rew.itemId, {
          itemId: rew.itemId,
          itemName: rew.itemName || 'Millet Tiffin',
          stampsCount: 0,
          unlockedCount: 1,
        });
      }
    }
  }
  const stampCards = Array.from(stampItemsMap.values());

  return (
    <div className="space-y-5 animate-fade-slide-up">
      {/* Greeting & Points Card */}
      <section className="rounded-3xl bg-[#0F4A33] text-white p-5 shadow-md border-b-4 border-[#F5B90A] relative overflow-hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F5B90A]">
              Namaste, {customer.name} 👋
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-black text-white">{points}</span>
              <span className="text-sm font-semibold text-white/80">/ {pointsNeeded} pts</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenQr}
            className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-[#F5B90A] hover:bg-[#e5ad08] active:scale-95 text-[#0F4A33] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-sm transition-all shrink-0"
          >
            <QrCode className="w-4 h-4" />
            My QR
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="w-full h-3 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#F5B90A] transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-white/90">
            <span>
              {pointsRemaining === 0
                ? 'Reward threshold reached!'
                : `${pointsRemaining} more pts for a free item up to ₹${maxRewardValue}`}
            </span>
            <span className="font-bold text-[#F5B90A]">{progressPct}%</span>
          </div>
        </div>

        <p className="mt-3 pt-3 border-t border-white/15 text-[11px] text-white/75">
          Earn {rules?.pointsPerStep || 1} point per ₹{rules?.rupeesPerStep || 10} spent • Plain Dosa, Idly, Bellam Coffee & more!
        </p>
      </section>

      {/* Unlocked Rewards Banner */}
      {unlockedRewards.length > 0 && (
        <section className="rounded-2xl bg-[#FFEDE6] border-2 border-[#E8541F] p-4 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#E8541F]">
            <Sparkles className="w-5 h-5 shrink-0" />
            <h2 className="font-extrabold text-sm">
              You have {unlockedRewards.length} FREE reward{unlockedRewards.length > 1 ? 's' : ''} unlocked!
            </h2>
          </div>

          <div className="space-y-2">
            {unlockedRewards.map((rew) => (
              <div
                key={rew.id}
                className="rounded-xl bg-white px-3.5 py-2.5 border border-[#E8541F]/25 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="font-bold text-sm text-[#1B2A22] truncate">{rew.title}</div>
                  <div className="text-xs text-[#53665C] truncate">{rew.subtitle}</div>
                </div>
                <Gift className="w-5 h-5 text-[#E8541F] shrink-0" />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenQr}
            className="w-full min-h-[46px] rounded-xl bg-[#E8541F] hover:bg-[#d14716] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition-all"
          >
            <QrCode className="w-4 h-4" />
            Show this to staff to redeem
          </button>
        </section>
      )}

      {/* Active Offers Carousel */}
      {offers.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-base font-extrabold text-[#1B2A22] flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-[#E8541F]" />
              Active Offers
            </h2>
            <Link
              to="/offers"
              className="min-h-[44px] inline-flex items-center gap-0.5 text-xs font-bold text-[#0F4A33] hover:underline"
            >
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1 -mx-1 px-1">
            {offers.map((offer) => (
              <Link
                key={offer.id}
                to="/offers"
                className="snap-start shrink-0 w-[82%] max-w-[290px] rounded-2xl bg-white border border-[#E6DCC4] p-4 shadow-xs hover:border-[#F5B90A] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    {offer.limitedTime && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[#E8541F] text-white">
                        Limited time
                      </span>
                    )}
                    {offer.priceTag && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FEF3C7] text-[#0F4A33]">
                        {offer.priceTag}
                      </span>
                    )}
                  </div>
                  <h3 className="font-extrabold text-sm text-[#1B2A22] leading-snug">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-[#53665C] mt-1 line-clamp-2">
                    {offer.description}
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-[#0F4A33] mt-3">
                  {offer.validity}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Your Stamp Cards */}
      <section>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-base font-extrabold text-[#1B2A22] flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#0F4A33]" />
            Your Stamp Cards
          </h2>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#0F4A33]">
            {stampsNeeded} + 1 FREE
          </span>
        </div>

        <p className="text-xs text-[#53665C] mb-3">
          Buy the same tiffin item {stampsNeeded} times, and your {stampsNeeded + 1}th is FREE!
        </p>

        {stampCards.length > 0 ? (
          <div className="space-y-3">
            {stampCards.map((card) => (
              <StampCard
                key={card.itemId}
                itemName={card.itemName}
                stampsCount={card.stampsCount}
                stampsNeeded={stampsNeeded}
                unlockedCount={card.unlockedCount}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-[#D8CBB0] p-6 text-center space-y-2.5">
            <UtensilsCrossed className="w-8 h-8 mx-auto text-[#0F4A33]/40" />
            <h3 className="font-bold text-sm text-[#1B2A22]">No stamp cards started yet</h3>
            <p className="text-xs text-[#53665C]">
              Show your QR code when you order a Millet Dosa, Idly, Vada, or Beverage to start your first stamp card!
            </p>
            <Link
              to="/menu"
              className="inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F4A33] text-[#F5B90A] text-xs font-bold"
            >
              Explore Millet Menu <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
