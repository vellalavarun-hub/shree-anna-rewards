import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BarChart3, Lock, PlusCircle, Settings, Store } from 'lucide-react';
import BrandLogo from '../../components/BrandLogo';
import { getMenu, getRules } from '../../data/store';
import AdminCatalogTab from './AdminCatalogTab';
import AdminDashboardTab from './AdminDashboardTab';
import AdminPinGate from './AdminPinGate';
import AdminSettingsTab from './AdminSettingsTab';
import StaffCounterTab from './StaffCounterTab';

const ADMIN_SESSION_KEY = 'shree_anna_admin_authed';

export default function AdminShell() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true');
  const [activeTab, setActiveTab] = useState('counter');
  const [menu, setMenu] = useState([]);
  const [rules, setRules] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadCore = useCallback(async () => {
    const [m, r] = await Promise.all([getMenu({ includeHidden: false }), getRules()]);
    setMenu(m);
    setRules(r);
  }, []);

  useEffect(() => {
    if (authed) {
      loadCore();
    }
  }, [authed, refreshKey, loadCore]);

  const handleAuthenticated = () => {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    setAuthed(true);
  };

  const handleLock = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAuthed(false);
  };

  const handleDataChanged = () => {
    setRefreshKey((k) => k + 1);
  };

  if (!authed) {
    return <AdminPinGate onAuthenticated={handleAuthenticated} />;
  }

  const tabs = [
    { id: 'counter', label: 'Add Visit', icon: PlusCircle },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'catalog', label: 'Menu & Offers', icon: Store },
    { id: 'settings', label: 'Rules & Logs', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#FFF9EC] flex flex-col max-w-2xl mx-auto shadow-xl border-x border-[#E6DCC4]/60">
      <header className="no-print sticky top-0 z-30 bg-[#0F4A33] text-white px-4 py-3 border-b-2 border-[#F5B90A]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <BrandLogo size="sm" onBadge />
            <div>
              <div className="text-xs font-extrabold text-[#F5B90A] uppercase tracking-wider">
                Staff & Admin
              </div>
              <div className="text-[11px] text-white/75">Counter & Loyalty Control</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              to="/"
              className="min-h-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-[#FFF9EC] inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Customer
            </Link>
            <button
              type="button"
              onClick={handleLock}
              className="min-h-[44px] min-w-[44px] px-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-[#F5B90A] inline-flex items-center justify-center gap-1"
              title="Lock Admin"
              aria-label="Lock Admin"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Admin Sub-Nav */}
        <div className="grid grid-cols-4 gap-1.5 mt-3">
          {tabs.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`min-h-[44px] px-1.5 py-1.5 rounded-xl text-[11px] font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1 transition-colors ${
                  active
                    ? 'bg-[#F5B90A] text-[#0F4A33]'
                    : 'bg-white/10 text-white/85 hover:bg-white/15'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 p-4">
        {activeTab === 'counter' && (
          <StaffCounterTab menu={menu} rules={rules} onDataChanged={handleDataChanged} />
        )}
        {activeTab === 'dashboard' && <AdminDashboardTab refreshKey={refreshKey} />}
        {activeTab === 'catalog' && <AdminCatalogTab onDataChanged={handleDataChanged} />}
        {activeTab === 'settings' && (
          <AdminSettingsTab
            rules={rules}
            onRulesUpdated={setRules}
            onDataChanged={handleDataChanged}
          />
        )}
      </main>
    </div>
  );
}
