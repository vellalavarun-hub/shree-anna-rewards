import React, { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Clock, Home, Lock, LogOut, QrCode, Tag, UtensilsCrossed } from 'lucide-react';
import BrandLogo from '../../components/BrandLogo';
import CelebrationModal from '../../components/CelebrationModal';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import MyQrModal from '../../components/MyQrModal';
import {
  getCurrentCustomer,
  getMenu,
  getOffers,
  getRules,
  getUncelebratedRewards,
  loginCustomer,
  loginDemoCustomer,
  logoutCustomer,
  markRewardsCelebrated,
} from '../../data/store';
import CustomerWelcome from './CustomerWelcome';

export default function CustomerShell() {
  const [loading, setLoading] = useState(true);
  const [customer, setCustomer] = useState(null);
  const [rules, setRules] = useState(null);
  const [menu, setMenu] = useState([]);
  const [offers, setOffers] = useState([]);
  const [qrOpen, setQrOpen] = useState(false);
  const [celebratingRewards, setCelebratingRewards] = useState([]);

  const refreshData = useCallback(async () => {
    const [cust, r, m, o] = await Promise.all([
      getCurrentCustomer(),
      getRules(),
      getMenu({ includeHidden: false }),
      getOffers({ includeExpired: false }),
    ]);
    setCustomer(cust);
    setRules(r);
    setMenu(m);
    setOffers(o);

    if (cust) {
      const uncelebrated = getUncelebratedRewards(cust);
      if (uncelebrated.length > 0) {
        setCelebratingRewards(uncelebrated);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshData();
    const onStorage = () => {
      refreshData();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [refreshData]);

  const handleLogin = async (creds) => {
    await loginCustomer(creds);
    await refreshData();
  };

  const handleDemoLogin = async () => {
    await loginDemoCustomer();
    await refreshData();
  };

  const handleLogout = async () => {
    await logoutCustomer();
    setCustomer(null);
    setQrOpen(false);
    setCelebratingRewards([]);
  };

  const handleDismissCelebration = () => {
    markRewardsCelebrated(celebratingRewards.map((r) => r.id));
    setCelebratingRewards([]);
  };

  const handleShowQrFromCelebration = () => {
    markRewardsCelebrated(celebratingRewards.map((r) => r.id));
    setCelebratingRewards([]);
    setQrOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFF9EC]">
        <LoadingSkeleton />
      </div>
    );
  }

  if (!customer) {
    return <CustomerWelcome onLogin={handleLogin} onDemoLogin={handleDemoLogin} />;
  }

  const navItems = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/menu', label: 'Menu', icon: UtensilsCrossed },
    { to: '/offers', label: 'Offers', icon: Tag },
    { to: '/history', label: 'History', icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-[#FFF9EC] flex flex-col max-w-md mx-auto shadow-xl border-x border-[#E6DCC4]/60 relative">
      {/* Top Green Menu-Board Header */}
      <header className="sticky top-0 z-30 bg-[#0F4A33] text-white px-4 py-3 border-b-2 border-[#F5B90A] shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2.5 min-w-0">
            <BrandLogo size="sm" onBadge />
            <div className="min-w-0 hidden xs:block sm:block">
              <div className="text-[11px] text-[#F5B90A] font-bold leading-tight truncate">
                A Millet QSR
              </div>
              {customer.isDemo && (
                <span className="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/15 text-white/90 mt-0.5">
                  DEMO
                </span>
              )}
            </div>
          </Link>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-[#F5B90A] text-[#0F4A33] font-extrabold text-xs inline-flex items-center justify-center gap-1 shadow-xs"
              aria-label="Open My QR"
            >
              <QrCode className="w-4 h-4" />
              <span>QR</span>
            </button>

            <Link
              to="/admin"
              className="min-h-[44px] min-w-[44px] px-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white/90 text-xs font-semibold inline-flex items-center justify-center gap-1"
              title="Staff & Admin Portal"
            >
              <Lock className="w-3.5 h-3.5 text-[#F5B90A]" />
              <span>Staff</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-white/80 inline-flex items-center justify-center"
              title="Switch Customer"
              aria-label="Switch Customer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 pb-24">
        <Outlet
          context={{
            customer,
            rules,
            menu,
            offers,
            onOpenQr: () => setQrOpen(true),
            refreshData,
          }}
        />
      </main>

      {/* Sticky Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-white/95 backdrop-blur-md border-t border-[#E6DCC4] px-2 py-1.5 shadow-[0_-4px_20px_rgba(15,74,51,0.08)]"
        aria-label="Customer Navigation"
      >
        <div className="grid grid-cols-4 gap-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors ${
                  isActive
                    ? 'bg-[#0F4A33] text-[#F5B90A]'
                    : 'text-[#53665C] hover:bg-[#FFF9EC]'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Modals */}
      <MyQrModal customer={customer} isOpen={qrOpen} onClose={() => setQrOpen(false)} />
      <CelebrationModal
        rewards={celebratingRewards}
        onClose={handleDismissCelebration}
        onShowQr={handleShowQrFromCelebration}
      />
    </div>
  );
}
