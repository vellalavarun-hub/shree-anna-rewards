import React, { useEffect, useState } from 'react';
import { History, KeyRound, Printer, RotateCcw, Save, Sliders } from 'lucide-react';
import QrCodeCanvas from '../../components/QrCodeCanvas';
import {
  changeAdminPin,
  getAuditLog,
  getRules,
  resetDemoData,
  updateRules,
} from '../../data/store';

export default function AdminSettingsTab({ rules: initialRules, onRulesUpdated, onDataChanged }) {
  const [rulesForm, setRulesForm] = useState(
    initialRules || {
      stampsNeeded: 5,
      pointsPerStep: 1,
      rupeesPerStep: 10,
      pointsNeeded: 100,
      maxRewardValue: 60,
    }
  );
  const [pinForm, setPinForm] = useState({ currentPin: '', newPin: '' });
  const [auditLog, setAuditLog] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [confirmReset, setConfirmReset] = useState(false);

  const loadData = async () => {
    const [r, logs] = await Promise.all([getRules(), getAuditLog()]);
    setRulesForm(r);
    setAuditLog(logs);
  };

  useEffect(() => {
    loadData();
  }, []);

  const showMessage = (type, text) => {
    setMsg({ type, text });
    setTimeout(() => setMsg({ type: '', text: '' }), 3000);
  };

  const handleSaveRules = async (e) => {
    e.preventDefault();
    const updated = await updateRules(rulesForm);
    onRulesUpdated?.(updated);
    onDataChanged?.();
    await loadData();
    showMessage('success', 'Loyalty rules updated!');
  };

  const handleChangePin = async (e) => {
    e.preventDefault();
    try {
      await changeAdminPin(pinForm.currentPin, pinForm.newPin);
      setPinForm({ currentPin: '', newPin: '' });
      await loadData();
      showMessage('success', 'Staff PIN updated!');
    } catch (err) {
      showMessage('error', err.message || 'Could not update PIN.');
    }
  };

  const handleResetDemo = async () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    await resetDemoData();
    setConfirmReset(false);
    await loadData();
    onDataChanged?.();
    showMessage('success', 'Demo data restored! Demo Customer is back at 3/5 stamps & 80/100 pts.');
  };

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://shree-anna.app';

  return (
    <div className="space-y-5 pb-8">
      {msg.text && (
        <div
          className={`p-3 rounded-xl border text-xs font-bold ${
            msg.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-emerald-50 border-emerald-400 text-emerald-800'
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* Loyalty Rules */}
      <form onSubmit={handleSaveRules} className="bg-white rounded-2xl border border-[#E6DCC4] p-4 shadow-xs space-y-3">
        <h2 className="text-sm font-extrabold text-[#0F4A33] flex items-center gap-1.5 uppercase tracking-wide">
          <Sliders className="w-4 h-4" />
          Loyalty Rules
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-[#53665C] mb-1">
              Stamps for Free Item
            </label>
            <input
              type="number"
              min="2"
              max="20"
              value={rulesForm.stampsNeeded}
              onChange={(e) => setRulesForm((f) => ({ ...f, stampsNeeded: Number(e.target.value) }))}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#53665C] mb-1">
              Points Needed for Reward
            </label>
            <input
              type="number"
              min="10"
              max="2000"
              value={rulesForm.pointsNeeded}
              onChange={(e) => setRulesForm((f) => ({ ...f, pointsNeeded: Number(e.target.value) }))}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#53665C] mb-1">
              Points Earned per Step
            </label>
            <input
              type="number"
              min="1"
              max="50"
              value={rulesForm.pointsPerStep}
              onChange={(e) => setRulesForm((f) => ({ ...f, pointsPerStep: Number(e.target.value) }))}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#53665C] mb-1">
              Per ₹ Spent (Step)
            </label>
            <input
              type="number"
              min="1"
              max="500"
              value={rulesForm.rupeesPerStep}
              onChange={(e) => setRulesForm((f) => ({ ...f, rupeesPerStep: Number(e.target.value) }))}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-sm font-bold"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-[11px] font-bold text-[#53665C] mb-1">
              Points Reward Max Value (₹)
            </label>
            <input
              type="number"
              min="10"
              max="1000"
              value={rulesForm.maxRewardValue}
              onChange={(e) => setRulesForm((f) => ({ ...f, maxRewardValue: Number(e.target.value) }))}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-sm font-bold"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full min-h-[46px] rounded-xl bg-[#0F4A33] text-[#F5B90A] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
        >
          <Save className="w-4 h-4" />
          Save Rules
        </button>
      </form>

      {/* Printable Counter QR */}
      <section className="bg-white rounded-2xl border border-[#E6DCC4] p-4 shadow-xs text-center space-y-3">
        <h2 className="text-sm font-extrabold text-[#0F4A33] uppercase tracking-wide">
          Printable Counter QR Standee
        </h2>
        <p className="text-xs text-[#53665C]">
          Place this at the Shree Anna billing counter so customers can scan & open the loyalty app.
        </p>
        <div className="flex justify-center">
          <QrCodeCanvas value={appUrl} size={160} />
        </div>
        <div className="text-[11px] font-mono text-[#53665C] break-all">{appUrl}</div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print min-h-[44px] px-4 rounded-xl bg-[#FFF9EC] border border-[#0F4A33]/30 text-[#0F4A33] text-xs font-extrabold inline-flex items-center gap-1.5"
        >
          <Printer className="w-4 h-4" />
          Print Counter QR
        </button>
      </section>

      {/* Change PIN */}
      <form onSubmit={handleChangePin} className="no-print bg-white rounded-2xl border border-[#E6DCC4] p-4 shadow-xs space-y-3">
        <h2 className="text-sm font-extrabold text-[#0F4A33] flex items-center gap-1.5 uppercase tracking-wide">
          <KeyRound className="w-4 h-4" />
          Change Staff PIN
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="password"
            inputMode="numeric"
            value={pinForm.currentPin}
            onChange={(e) => setPinForm((p) => ({ ...p, currentPin: e.target.value.replace(/\D/g, '') }))}
            placeholder="Current PIN"
            className="min-h-[44px] px-3 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-xs"
          />
          <input
            type="password"
            inputMode="numeric"
            maxLength={6}
            value={pinForm.newPin}
            onChange={(e) => setPinForm((p) => ({ ...p, newPin: e.target.value.replace(/\D/g, '').slice(0, 6) }))}
            placeholder="New 4-6 digit PIN"
            className="min-h-[44px] px-3 rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] text-xs"
          />
        </div>
        <button
          type="submit"
          className="w-full min-h-[44px] rounded-xl bg-[#0F4A33]/10 hover:bg-[#0F4A33]/15 text-[#0F4A33] text-xs font-extrabold"
        >
          Update PIN
        </button>
      </form>

      {/* Reset Demo Data */}
      <section className="no-print rounded-2xl bg-[#FEF3C7]/65 border-2 border-[#F5B90A] p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#1B2A22]">Demo Controls</h2>
          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#0F4A33] text-[#F5B90A]">
            Replay Ready
          </span>
        </div>
        <p className="text-xs text-[#53665C]">
          Restores Demo Customer (3/5 Plain Dosa stamps, 80/100 pts, 6 visits), demo offers, default menu & PIN (1234).
        </p>
        <button
          type="button"
          onClick={handleResetDemo}
          className={`w-full min-h-[46px] rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-all ${
            confirmReset
              ? 'bg-[#E8541F] text-white'
              : 'bg-white border border-[#E8541F] text-[#E8541F] hover:bg-[#FFEDE6]'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          {confirmReset ? 'Tap again to confirm Reset Demo Data' : 'Reset demo data'}
        </button>
      </section>

      {/* Audit Log */}
      <section className="no-print bg-white rounded-2xl border border-[#E6DCC4] p-4 shadow-xs space-y-3">
        <h2 className="text-sm font-extrabold text-[#0F4A33] flex items-center gap-1.5 uppercase tracking-wide">
          <History className="w-4 h-4" />
          Audit Log ({auditLog.length})
        </h2>
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {auditLog.map((entry) => (
            <div key={entry.id} className="rounded-xl bg-[#FFF9EC] border border-[#E6DCC4] p-2.5 text-xs">
              <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-[#53665C]">
                <span className="uppercase text-[#0F4A33]">{entry.action.replace(/_/g, ' ')}</span>
                <span>{new Date(entry.timestamp).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</span>
              </div>
              <p className="text-[#1B2A22] mt-1 leading-snug">{entry.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
