import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  Gift,
  Minus,
  Plus,
  QrCode,
  Search,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { VegBadge } from '../../components/MenuItemThumb';
import {
  addVisit,
  getCustomer,
  MENU_CATEGORIES,
  normalizePhone,
  redeemReward,
  searchCustomers,
} from '../../data/store';

export default function StaffCounterTab({ menu, rules, onDataChanged }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [newGuestName, setNewGuestName] = useState('');

  const [category, setCategory] = useState('ALL');
  const [itemFilter, setItemFilter] = useState('');
  const [cart, setCart] = useState({});

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState(null);

  const loadCustomers = async (q = '') => {
    const list = await searchCustomers(q);
    setCustomers(list);
  };

  useEffect(() => {
    loadCustomers('');
  }, []);

  const handleSearchChange = async (val) => {
    setSearchQuery(val);
    setError('');
    const list = await searchCustomers(val);
    setCustomers(list);

    // Auto-select if exact QR payload or exact 10-digit phone match
    const normalized = normalizePhone(val);
    if (normalized.length === 10 && (val.toUpperCase().includes('SHREEANNA:') || list.length === 1)) {
      const exact = list.find((c) => c.phone === normalized);
      if (exact) {
        setSelectedCustomer(exact);
      }
    }
  };

  const handleSelectCustomer = async (cust) => {
    const fresh = await getCustomer(cust.phone);
    setSelectedCustomer(fresh || cust);
    setError('');
    setFeedback(null);
  };

  const handleCreateWalkIn = async () => {
    const phone = normalizePhone(searchQuery);
    if (phone.length !== 10) return;
    setSelectedCustomer({
      phone,
      name: newGuestName.trim() || `Guest ${phone.slice(-4)}`,
      points: 0,
      stamps: {},
      unlockedRewards: [],
      isNewWalkIn: true,
    });
    setNewGuestName('');
    setError('');
  };

  const updateQty = (itemId, delta) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[itemId] || 0) + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: nextQty };
    });
    setError('');
  };

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .map(([itemId, qty]) => {
        const item = menu.find((m) => m.id === itemId);
        return item ? { ...item, qty } : null;
      })
      .filter(Boolean);
  }, [cart, menu]);

  const billTotal = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.price * entry.qty, 0),
    [cartEntries]
  );

  const pointsPreview = useMemo(() => {
    if (!rules) return 0;
    return Math.floor(billTotal / rules.rupeesPerStep) * rules.pointsPerStep;
  }, [billTotal, rules]);

  const stampPreviews = useMemo(() => {
    if (!selectedCustomer || !rules) return [];
    return cartEntries
      .filter((e) => e.stampEligible)
      .map((e) => {
        const prev = selectedCustomer.stamps?.[e.id] || 0;
        const after = prev + e.qty;
        const unlocks = Math.floor(after / rules.stampsNeeded);
        return {
          id: e.id,
          name: e.name,
          prev,
          after,
          unlocks,
          needed: rules.stampsNeeded,
        };
      });
  }, [cartEntries, selectedCustomer, rules]);

  const handleConfirmVisit = async () => {
    if (!selectedCustomer) {
      setError('Tap 1: Select a customer by phone or QR first.');
      return;
    }
    if (cartEntries.length === 0) {
      setError('Tap 2: Add at least one menu item.');
      return;
    }
    try {
      setSubmitting(true);
      setError('');
      const res = await addVisit({
        customerPhone: selectedCustomer.phone,
        customerName: selectedCustomer.name,
        cartItems: cartEntries.map((e) => ({ itemId: e.id, qty: e.qty })),
      });
      setSelectedCustomer(res.customer);
      setCart({});
      setFeedback({
        type: 'visit',
        customerName: res.customer.name,
        billTotal: res.visit.totalAmount,
        pointsEarned: res.pointsEarned,
        newlyUnlocked: res.newlyUnlocked,
      });
      await loadCustomers(searchQuery);
      onDataChanged?.();
    } catch (err) {
      setError(err.message || 'Could not record visit.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRedeem = async (rewardId) => {
    if (!selectedCustomer) return;
    try {
      setSubmitting(true);
      setError('');
      const res = await redeemReward({
        customerPhone: selectedCustomer.phone,
        rewardId,
      });
      setSelectedCustomer(res.customer);
      setFeedback({
        type: 'redeem',
        customerName: res.customer.name,
        rewardTitle: res.redeemedReward.title,
      });
      await loadCustomers(searchQuery);
      onDataChanged?.();
    } catch (err) {
      setError(err.message || 'Could not redeem reward.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredMenu = useMemo(() => {
    const q = itemFilter.trim().toLowerCase();
    return menu.filter((m) => {
      const catOk = category === 'ALL' || m.category === category;
      const qOk = !q || m.name.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [menu, category, itemFilter]);

  const normalizedInputPhone = normalizePhone(searchQuery);
  const canCreateNew =
    normalizedInputPhone.length === 10 &&
    !customers.some((c) => c.phone === normalizedInputPhone);

  return (
    <div className="space-y-4 pb-28">
      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`rounded-2xl p-4 border-2 shadow-sm animate-fade-slide-up ${
            feedback.newlyUnlocked?.length > 0
              ? 'bg-[#FFEDE6] border-[#E8541F]'
              : 'bg-emerald-50 border-emerald-500'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5">
              {feedback.newlyUnlocked?.length > 0 ? (
                <Sparkles className="w-5 h-5 text-[#E8541F] shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              )}
              <div>
                {feedback.type === 'visit' ? (
                  <>
                    <div className="font-extrabold text-sm text-[#1B2A22]">
                      Visit confirmed for {feedback.customerName} (₹{feedback.billTotal})
                    </div>
                    <div className="text-xs text-[#53665C] mt-0.5">
                      Added <strong>+{feedback.pointsEarned} pts</strong> & stamps updated.
                    </div>
                    {feedback.newlyUnlocked?.map((r) => (
                      <div
                        key={r.id}
                        className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8541F] text-white text-xs font-extrabold"
                      >
                        <Gift className="w-3.5 h-3.5" />
                        UNLOCKED: {r.title}!
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    <div className="font-extrabold text-sm text-[#1B2A22]">
                      Redeemed: {feedback.rewardTitle}
                    </div>
                    <div className="text-xs text-[#53665C] mt-0.5">
                      Marked redeemed for {feedback.customerName}. Logged in audit trail.
                    </div>
                  </>
                )}

                <div className="mt-2.5">
                  <Link
                    to="/"
                    className="inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1 rounded-xl bg-[#0F4A33] text-[#F5B90A] text-xs font-bold"
                  >
                    Open Customer Screen <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#53665C]"
              aria-label="Dismiss feedback"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-red-700" role="alert">
          {error}
        </div>
      )}

      {/* TAP 1: Find or Select Customer */}
      <section className="bg-white rounded-2xl border border-[#E6DCC4] p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#0F4A33] uppercase tracking-wide">
            1. Find Customer (Phone or QR)
          </h2>
          {selectedCustomer && (
            <button
              type="button"
              onClick={() => setSelectedCustomer(null)}
              className="text-xs font-bold text-[#E8541F] hover:underline"
            >
              Change
            </button>
          )}
        </div>

        {!selectedCustomer ? (
          <>
            <div className="relative">
              <QrCode className="w-4 h-4 text-[#53665C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search phone, name, or paste SHREEANNA:9999999999"
                className="w-full min-h-[46px] pl-10 pr-10 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-sm text-[#1B2A22] focus:outline-none focus:ring-2 focus:ring-[#0F4A33]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-[#53665C]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {canCreateNew && (
              <div className="p-3 rounded-xl bg-[#FEF3C7]/70 border border-[#F5B90A] space-y-2">
                <p className="text-xs font-bold text-[#0F4A33]">
                  New phone {normalizedInputPhone} — quick register at counter:
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    placeholder="Customer name (optional)"
                    className="flex-1 min-h-[44px] px-3 rounded-xl bg-white border border-[#E6DCC4] text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleCreateWalkIn}
                    className="min-h-[44px] px-3.5 rounded-xl bg-[#0F4A33] text-[#F5B90A] text-xs font-bold inline-flex items-center gap-1"
                  >
                    <UserPlus className="w-4 h-4" />
                    Select
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {customers.slice(0, 6).map((c) => (
                <button
                  key={c.phone}
                  type="button"
                  onClick={() => handleSelectCustomer(c)}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FFF9EC] hover:bg-[#FEF3C7] border border-[#E6DCC4] text-left transition-colors"
                >
                  <div className="text-xs font-extrabold text-[#1B2A22] flex items-center gap-1.5">
                    <span>{c.name}</span>
                    {c.unlockedRewards?.length > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-[#E8541F] text-white text-[10px]">
                        {c.unlockedRewards.length} FREE
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-[#53665C]">{c.phone} • {c.points} pts</div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-xl bg-[#0F4A33] text-white p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-extrabold text-base">{selectedCustomer.name}</div>
                <div className="text-xs font-mono text-[#F5B90A]">
                  {selectedCustomer.phone} • {selectedCustomer.points} / {rules?.pointsNeeded || 100} pts
                </div>
              </div>
              <div className="text-right text-xs text-white/80">
                <div>{selectedCustomer.visitCount || 0} visits</div>
                {selectedCustomer.stamps?.['millet-plain-dosa'] > 0 && (
                  <div className="text-[#F5B90A] font-bold">
                    Plain Dosa: {selectedCustomer.stamps['millet-plain-dosa']}/{rules?.stampsNeeded || 5}
                  </div>
                )}
              </div>
            </div>

            {/* Redeemable Rewards for this customer */}
            {selectedCustomer.unlockedRewards?.length > 0 && (
              <div className="pt-2.5 border-t border-white/15 space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#F5B90A] flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5" />
                  Unlocked Rewards — Tap to Redeem
                </div>
                {selectedCustomer.unlockedRewards.map((rew) => (
                  <div
                    key={rew.id}
                    className="rounded-xl bg-white text-[#1B2A22] p-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold truncate">{rew.title}</div>
                      <div className="text-[11px] text-[#53665C] truncate">{rew.subtitle}</div>
                    </div>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleRedeem(rew.id)}
                      className="min-h-[44px] px-4 rounded-xl bg-[#E8541F] hover:bg-[#d14716] text-white text-xs font-extrabold shrink-0 transition-colors"
                    >
                      Redeem
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* TAP 2: Select Menu Items */}
      <section className="bg-white rounded-2xl border border-[#E6DCC4] p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-[#0F4A33] uppercase tracking-wide">
            2. Tap Items Bought
          </h2>
          {cartEntries.length > 0 && (
            <button
              type="button"
              onClick={() => setCart({})}
              className="text-xs font-bold text-[#53665C] hover:text-[#E8541F]"
            >
              Clear ({cartEntries.reduce((s, e) => s + e.qty, 0)})
            </button>
          )}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#53665C] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={itemFilter}
            onChange={(e) => setItemFilter(e.target.value)}
            placeholder="Quick filter menu items..."
            className="w-full min-h-[44px] pl-9 pr-3 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-sm focus:outline-none focus:ring-2 focus:ring-[#0F4A33]"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {['ALL', ...MENU_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[40px] px-3 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#0F4A33] text-[#F5B90A]'
                  : 'bg-[#FFF9EC] text-[#1B2A22] border border-[#E6DCC4]'
              }`}
            >
              {cat === 'ALL' ? 'All' : cat}
            </button>
          ))}
        </div>

        <div className="divide-y divide-[#E6DCC4]/70 max-h-[360px] overflow-y-auto pr-0.5">
          {filteredMenu.map((item) => {
            const qty = cart[item.id] || 0;
            return (
              <div key={item.id} className="py-2.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => updateQty(item.id, 1)}
                  className="min-w-0 flex-1 text-left py-1"
                >
                  <div className="flex items-center gap-1.5">
                    <VegBadge size="sm" />
                    <span className="font-bold text-sm text-[#1B2A22] truncate">{item.name}</span>
                  </div>
                  <div className="text-xs font-extrabold text-[#0F4A33] mt-0.5">₹{item.price}</div>
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  {qty > 0 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        className="w-11 h-11 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] flex items-center justify-center text-[#0F4A33]"
                        aria-label={`Decrease ${item.name}`}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-7 text-center font-black text-sm text-[#1B2A22]">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="w-11 h-11 rounded-xl bg-[#0F4A33] text-[#F5B90A] flex items-center justify-center"
                        aria-label={`Increase ${item.name}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="min-h-[44px] px-3.5 rounded-xl bg-[#0F4A33]/10 hover:bg-[#0F4A33] hover:text-[#F5B90A] text-[#0F4A33] text-xs font-extrabold inline-flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TAP 3: Sticky Checkout & Confirm Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl z-30 bg-white border-t-2 border-[#0F4A33] px-4 py-3 shadow-[0_-6px_24px_rgba(15,74,51,0.14)]">
        {stampPreviews.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-2">
            {stampPreviews.map((sp) => (
              <span
                key={sp.id}
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  sp.unlocks > 0
                    ? 'bg-[#E8541F] text-white'
                    : 'bg-[#FEF3C7] text-[#0F4A33]'
                }`}
              >
                {sp.name}: {sp.prev}/{sp.needed} → {sp.after}/{sp.needed}
                {sp.unlocks > 0 ? ' 🎉 FREE!' : ''}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold text-[#53665C]">
              Bill Total • +{pointsPreview} pts
            </div>
            <div className="text-xl font-black text-[#0F4A33]">₹{billTotal}</div>
          </div>

          <button
            type="button"
            disabled={submitting || !selectedCustomer || cartEntries.length === 0}
            onClick={handleConfirmVisit}
            className="min-h-[48px] px-5 rounded-2xl bg-[#E8541F] hover:bg-[#d14716] disabled:bg-stone-300 disabled:text-stone-500 text-white font-extrabold text-sm shadow-sm transition-all"
          >
            {submitting ? 'Saving...' : '3. Confirm Visit'}
          </button>
        </div>
      </div>
    </div>
  );
}
