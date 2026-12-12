import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, Clock, Gift, Receipt } from 'lucide-react';
import { getCustomerHistory } from '../../data/store';

function formatDateTime(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export default function CustomerHistory({ customer }) {
  const [history, setHistory] = useState({ visits: [], redeemedRewards: [], unlockedRewards: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getCustomerHistory(customer.phone)
      .then((res) => {
        if (active) setHistory(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [customer.phone, customer.visitCount, customer.points]);

  return (
    <div className="space-y-4 animate-fade-slide-up">
      <div>
        <h1 className="text-xl font-black text-[#1B2A22]">Visit & Reward History</h1>
        <p className="text-xs text-[#53665C] mt-0.5">
          Every visit, point earned, and free tiffin redeemed.
        </p>
      </div>

      {/* Summary Tiles */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl bg-white border border-[#E6DCC4] p-3 text-center">
          <div className="text-xl font-black text-[#0F4A33]">{customer.visitCount || 0}</div>
          <div className="text-[11px] font-semibold text-[#53665C]">Visits</div>
        </div>
        <div className="rounded-2xl bg-white border border-[#E6DCC4] p-3 text-center">
          <div className="text-xl font-black text-[#0F4A33]">{customer.points || 0}</div>
          <div className="text-[11px] font-semibold text-[#53665C]">Points</div>
        </div>
        <div className="rounded-2xl bg-white border border-[#E6DCC4] p-3 text-center">
          <div className="text-xl font-black text-[#E8541F]">{history.redeemedRewards.length}</div>
          <div className="text-[11px] font-semibold text-[#53665C]">Redeemed</div>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-24 rounded-2xl bg-white border border-[#E6DCC4]" />
          <div className="h-24 rounded-2xl bg-white border border-[#E6DCC4]" />
        </div>
      ) : (
        <>
          {/* Redeemed Rewards */}
          {history.redeemedRewards.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-sm font-extrabold text-[#1B2A22] flex items-center gap-1.5">
                <Gift className="w-4 h-4 text-[#E8541F]" />
                Rewards Redeemed
              </h2>
              {history.redeemedRewards.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl bg-white border border-[#E6DCC4] p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#1B2A22] truncate">{r.title}</div>
                    <div className="text-[11px] text-[#53665C] mt-0.5">
                      Redeemed {formatDateTime(r.redeemedAt)}
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Used
                  </span>
                </div>
              ))}
            </section>
          )}

          {/* Visits List */}
          <section className="space-y-2.5">
            <h2 className="text-sm font-extrabold text-[#1B2A22] flex items-center gap-1.5">
              <Receipt className="w-4 h-4 text-[#0F4A33]" />
              Past Visits ({history.visits.length})
            </h2>

            {history.visits.length === 0 ? (
              <div className="rounded-2xl bg-white border border-dashed border-[#D8CBB0] p-8 text-center">
                <Clock className="w-8 h-8 mx-auto text-[#0F4A33]/40 mb-2" />
                <p className="font-bold text-sm text-[#1B2A22]">No visits recorded yet</p>
                <p className="text-xs text-[#53665C] mt-1">
                  Your counter orders will appear here once staff confirms your visit.
                </p>
              </div>
            ) : (
              history.visits.map((visit) => (
                <div
                  key={visit.id}
                  className="rounded-2xl bg-white border border-[#E6DCC4] p-4 shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#53665C]">
                      {formatDateTime(visit.createdAt)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#FEF3C7] text-[#0F4A33]">
                      +{visit.pointsEarned} pts
                    </span>
                  </div>

                  <div className="space-y-1">
                    {visit.items.map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-xs text-[#1B2A22]">
                        <span>
                          {item.qty} × {item.name}
                        </span>
                        <span className="font-semibold">₹{item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#E6DCC4] flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 text-[#0F4A33] font-semibold">
                      {visit.stampsEarned?.length > 0 && (
                        <>
                          <Award className="w-3.5 h-3.5 text-[#E8541F]" />
                          +{visit.stampsEarned.reduce((s, x) => s + x.count, 0)} stamp(s)
                        </>
                      )}
                    </span>
                    <span className="font-black text-sm text-[#1B2A22]">Total ₹{visit.totalAmount}</span>
                  </div>
                </div>
              ))
            )}
          </section>
        </>
      )}
    </div>
  );
}
