import React from 'react';
import { CalendarClock, QrCode, Tag } from 'lucide-react';

export default function CustomerOffers({ offers, onOpenQr }) {
  return (
    <div className="space-y-4 animate-fade-slide-up">
      <div>
        <h1 className="text-xl font-black text-[#1B2A22]">Special Offers</h1>
        <p className="text-xs text-[#53665C] mt-0.5">
          Show your Shree Anna QR code at the counter to avail active deals.
        </p>
      </div>

      {offers.length === 0 ? (
        <div className="rounded-2xl bg-white border border-dashed border-[#D8CBB0] p-8 text-center space-y-2">
          <Tag className="w-8 h-8 mx-auto text-[#0F4A33]/40" />
          <p className="font-bold text-sm text-[#1B2A22]">No active offers right now</p>
          <p className="text-xs text-[#53665C]">Check back soon for fresh millet combos & specials!</p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="rounded-2xl bg-white border border-[#E6DCC4] overflow-hidden shadow-sm"
            >
              <div className="bg-[#0F4A33] px-4 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {offer.limitedTime && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[#E8541F] text-white">
                      Limited time
                    </span>
                  )}
                  {offer.isDemo && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/15 text-[#FFF9EC]">
                      Demo Offer
                    </span>
                  )}
                </div>
                {offer.priceTag && (
                  <span className="text-xs font-extrabold text-[#F5B90A]">
                    {offer.priceTag}
                  </span>
                )}
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <h2 className="text-base font-extrabold text-[#1B2A22] leading-snug">
                    {offer.title}
                  </h2>
                  <p className="text-xs text-[#53665C] mt-1.5 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E6DCC4]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4A33]">
                    <CalendarClock className="w-4 h-4 text-[#E8541F]" />
                    {offer.validity}
                  </span>

                  <button
                    type="button"
                    onClick={onOpenQr}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FEF3C7] hover:bg-[#fde89d] text-[#0F4A33] text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <QrCode className="w-4 h-4" />
                    My QR
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
