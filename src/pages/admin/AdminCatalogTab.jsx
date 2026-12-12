import React, { useEffect, useState } from 'react';
import { Edit3, Eye, EyeOff, Plus, Save, Tag, UtensilsCrossed } from 'lucide-react';
import { getMenu, getOffers, saveOffer, toggleOfferStatus, updateMenuItem } from '../../data/store';

export default function AdminCatalogTab({ onDataChanged }) {
  const [offers, setOffers] = useState([]);
  const [menu, setMenu] = useState([]);
  const [editingOffer, setEditingOffer] = useState(null);
  const [offerForm, setOfferForm] = useState({
    title: '',
    description: '',
    priceTag: '',
    validity: '',
    limitedTime: true,
  });
  const [priceEdits, setPriceEdits] = useState({});
  const [statusMsg, setStatusMsg] = useState('');

  const loadAll = async () => {
    const [o, m] = await Promise.all([
      getOffers({ includeExpired: true }),
      getMenu({ includeHidden: true }),
    ]);
    setOffers(o);
    setMenu(m);
    const prices = {};
    m.forEach((item) => {
      prices[item.id] = String(item.price);
    });
    setPriceEdits(prices);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const showToast = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 2500);
  };

  const handleOfferSubmit = async (e) => {
    e.preventDefault();
    if (!offerForm.title.trim()) return;
    await saveOffer({
      ...(editingOffer ? { id: editingOffer.id, active: editingOffer.active } : {}),
      ...offerForm,
    });
    setEditingOffer(null);
    setOfferForm({ title: '', description: '', priceTag: '', validity: '', limitedTime: true });
    await loadAll();
    onDataChanged?.();
    showToast('Offer saved!');
  };

  const startEditOffer = (offer) => {
    setEditingOffer(offer);
    setOfferForm({
      title: offer.title,
      description: offer.description,
      priceTag: offer.priceTag || '',
      validity: offer.validity || '',
      limitedTime: Boolean(offer.limitedTime),
    });
  };

  const handleToggleOffer = async (offer) => {
    await toggleOfferStatus(offer.id, !offer.active);
    await loadAll();
    onDataChanged?.();
    showToast(offer.active ? 'Offer expired.' : 'Offer reactivated.');
  };

  const handleSaveMenuPrice = async (item) => {
    const val = Number(priceEdits[item.id]);
    if (!val || val <= 0) return;
    await updateMenuItem(item.id, { price: val });
    await loadAll();
    onDataChanged?.();
    showToast(`Updated ${item.name} price to ₹${val}`);
  };

  const handleToggleVisibility = async (item) => {
    await updateMenuItem(item.id, { visible: !item.visible });
    await loadAll();
    onDataChanged?.();
    showToast(`${item.name} is now ${!item.visible ? 'visible' : 'hidden'}`);
  };

  return (
    <div className="space-y-6 pb-8">
      {statusMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-400 text-xs font-bold text-emerald-800">
          {statusMsg}
        </div>
      )}

      {/* Offers Manager */}
      <section className="bg-white rounded-2xl border border-[#E6DCC4] p-4 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#0F4A33] flex items-center gap-1.5 uppercase tracking-wide">
            <Tag className="w-4 h-4 text-[#E8541F]" />
            Offers Manager
          </h2>
          {editingOffer && (
            <button
              type="button"
              onClick={() => {
                setEditingOffer(null);
                setOfferForm({ title: '', description: '', priceTag: '', validity: '', limitedTime: true });
              }}
              className="text-xs font-bold text-[#E8541F]"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleOfferSubmit} className="space-y-2.5 bg-[#FFF9EC] p-3.5 rounded-xl border border-[#E6DCC4]">
          <input
            type="text"
            required
            value={offerForm.title}
            onChange={(e) => setOfferForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="Offer title (e.g. Morning Millet Combo)"
            className="w-full min-h-[44px] px-3 rounded-xl bg-white border border-[#E6DCC4] text-xs font-semibold"
          />
          <textarea
            rows={2}
            value={offerForm.description}
            onChange={(e) => setOfferForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Short description..."
            className="w-full p-3 rounded-xl bg-white border border-[#E6DCC4] text-xs"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={offerForm.priceTag}
              onChange={(e) => setOfferForm((f) => ({ ...f, priceTag: e.target.value }))}
              placeholder="Price tag (e.g. ₹59)"
              className="min-h-[44px] px-3 rounded-xl bg-white border border-[#E6DCC4] text-xs"
            />
            <input
              type="text"
              value={offerForm.validity}
              onChange={(e) => setOfferForm((f) => ({ ...f, validity: e.target.value }))}
              placeholder="Validity (e.g. Mon–Fri)"
              className="min-h-[44px] px-3 rounded-xl bg-white border border-[#E6DCC4] text-xs"
            />
          </div>
          <div className="flex items-center justify-between pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B2A22]">
              <input
                type="checkbox"
                checked={offerForm.limitedTime}
                onChange={(e) => setOfferForm((f) => ({ ...f, limitedTime: e.target.checked }))}
                className="w-4 h-4 accent-[#0F4A33]"
              />
              Show "Limited time" badge
            </label>
            <button
              type="submit"
              className="min-h-[44px] px-4 rounded-xl bg-[#0F4A33] text-[#F5B90A] text-xs font-extrabold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              {editingOffer ? 'Update Offer' : 'Add Offer'}
            </button>
          </div>
        </form>

        <div className="space-y-2">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className={`rounded-xl border p-3 flex items-center justify-between gap-2 ${
                offer.active ? 'bg-white border-[#E6DCC4]' : 'bg-stone-100 border-stone-200 opacity-75'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-[#1B2A22] truncate">{offer.title}</span>
                  {!offer.active && (
                    <span className="px-1.5 py-0.5 rounded bg-stone-300 text-[10px] font-bold">EXPIRED</span>
                  )}
                </div>
                <div className="text-[11px] text-[#53665C] truncate">
                  {offer.priceTag ? `${offer.priceTag} • ` : ''}{offer.validity}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => startEditOffer(offer)}
                  className="min-h-[40px] px-2.5 rounded-lg bg-[#FFF9EC] border border-[#E6DCC4] text-xs font-bold text-[#0F4A33] inline-flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleOffer(offer)}
                  className={`min-h-[40px] px-2.5 rounded-lg text-xs font-bold ${
                    offer.active
                      ? 'bg-[#FFEDE6] text-[#E8541F]'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {offer.active ? 'Expire' : 'Activate'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Menu Manager */}
      <section className="bg-white rounded-2xl border border-[#E6DCC4] p-4 shadow-xs space-y-3">
        <h2 className="text-sm font-extrabold text-[#0F4A33] flex items-center gap-1.5 uppercase tracking-wide">
          <UtensilsCrossed className="w-4 h-4 text-[#0F4A33]" />
          Menu Manager ({menu.length} items)
        </h2>

        <div className="divide-y divide-[#E6DCC4]/80 max-h-[420px] overflow-y-auto pr-1">
          {menu.map((item) => (
            <div key={item.id} className="py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className={`font-bold text-xs truncate ${item.visible ? 'text-[#1B2A22]' : 'line-through text-stone-400'}`}>
                  {item.name}
                </div>
                <div className="text-[10px] text-[#53665C]">{item.category}</div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs font-bold text-[#53665C]">₹</span>
                <input
                  type="number"
                  min="1"
                  value={priceEdits[item.id] ?? item.price}
                  onChange={(e) => setPriceEdits((p) => ({ ...p, [item.id]: e.target.value }))}
                  className="w-16 min-h-[40px] px-2 rounded-lg bg-[#FFF9EC] border border-[#E6DCC4] text-xs font-bold text-center"
                  aria-label={`Price for ${item.name}`}
                />
                <button
                  type="button"
                  onClick={() => handleSaveMenuPrice(item)}
                  className="min-h-[40px] min-w-[40px] rounded-lg bg-[#0F4A33] text-[#F5B90A] flex items-center justify-center"
                  title="Save price"
                  aria-label={`Save price for ${item.name}`}
                >
                  <Save className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleVisibility(item)}
                  className={`min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center border ${
                    item.visible
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : 'bg-stone-100 border-stone-300 text-stone-500'
                  }`}
                  title={item.visible ? 'Hide item' : 'Show item'}
                  aria-label={item.visible ? `Hide ${item.name}` : `Show ${item.name}`}
                >
                  {item.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
