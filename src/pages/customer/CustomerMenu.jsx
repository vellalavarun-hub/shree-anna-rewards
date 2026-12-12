import React, { useMemo, useState } from 'react';
import { Search, Sparkles, X } from 'lucide-react';
import MenuItemThumb, { VegBadge } from '../../components/MenuItemThumb';
import { MENU_CATEGORIES } from '../../data/store';

export default function CustomerMenu({ menu, customer, rules }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [search, setSearch] = useState('');

  const stampsNeeded = rules?.stampsNeeded || 5;

  const filteredMenu = useMemo(() => {
    const q = search.trim().toLowerCase();
    return menu.filter((item) => {
      const catMatch = selectedCategory === 'ALL' || item.category === selectedCategory;
      const searchMatch = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [menu, selectedCategory, search]);

  const categories = ['ALL', ...MENU_CATEGORIES];

  return (
    <div className="space-y-4 animate-fade-slide-up">
      <div>
        <h1 className="text-xl font-black text-[#1B2A22]">Millet Menu</h1>
        <p className="text-xs text-[#53665C] mt-0.5">
          100% Pure Vegetarian • Freshly prepared millet tiffins & health drinks
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#53665C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dosa, idly, vada, coffee..."
          className="w-full min-h-[46px] pl-10 pr-10 rounded-2xl bg-white border border-[#E6DCC4] text-sm text-[#1B2A22] focus:outline-none focus:ring-2 focus:ring-[#0F4A33]"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[#53665C]"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          const label = cat === 'ALL' ? 'All Items' : cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] px-4 rounded-full text-xs font-extrabold whitespace-nowrap transition-all shrink-0 ${
                active
                  ? 'bg-[#0F4A33] text-[#F5B90A] shadow-sm'
                  : 'bg-white text-[#1B2A22] border border-[#E6DCC4] hover:border-[#0F4A33]/40'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Menu List */}
      {filteredMenu.length === 0 ? (
        <div className="rounded-2xl bg-white border border-dashed border-[#D8CBB0] p-8 text-center">
          <p className="font-bold text-sm text-[#1B2A22]">No matching items found</p>
          <p className="text-xs text-[#53665C] mt-1">Try clearing your search or switching category.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredMenu.map((item) => {
            const stampCount = customer?.stamps?.[item.id] || 0;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-[#E6DCC4] p-3.5 flex items-center gap-3.5 shadow-xs"
              >
                <MenuItemThumb item={item} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <VegBadge size="sm" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#53665C]">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-[15px] text-[#1B2A22] mt-0.5 truncate">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-black text-sm text-[#0F4A33]">₹{item.price}</span>
                    {item.stampEligible && stampCount > 0 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FEF3C7] text-[#0F4A33]">
                        <Sparkles className="w-3 h-3 text-[#E8541F]" />
                        {stampCount}/{stampsNeeded} stamps
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
