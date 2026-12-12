import React, { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Download, Gift, Repeat, TrendingUp, Users } from 'lucide-react';
import { exportCustomersCsv, exportVisitsCsv, getDashboardStats } from '../../data/store';

function downloadCsv(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function AdminDashboardTab({ refreshKey }) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboardStats().then(setStats);
  }, [refreshKey]);

  const handleExportCustomers = async () => {
    const csv = await exportCustomersCsv();
    downloadCsv('shree-anna-customers.csv', csv);
  };

  const handleExportVisits = async () => {
    const csv = await exportVisitsCsv();
    downloadCsv('shree-anna-visits.csv', csv);
  };

  if (!stats) {
    return <div className="h-48 rounded-2xl bg-white border border-[#E6DCC4] animate-pulse" />;
  }

  return (
    <div className="space-y-4 pb-8">
      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white border border-[#E6DCC4] p-4 shadow-xs">
          <div className="flex items-center justify-between text-[#53665C] mb-1">
            <span className="text-xs font-bold">Total Customers</span>
            <Users className="w-4 h-4 text-[#0F4A33]" />
          </div>
          <div className="text-2xl font-black text-[#0F4A33]">{stats.totalCustomers}</div>
          <div className="text-[11px] text-[#53665C] mt-0.5">Enrolled members</div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E6DCC4] p-4 shadow-xs">
          <div className="flex items-center justify-between text-[#53665C] mb-1">
            <span className="text-xs font-bold">Visits Today / Week</span>
            <TrendingUp className="w-4 h-4 text-[#E8541F]" />
          </div>
          <div className="text-2xl font-black text-[#0F4A33]">
            {stats.visitsToday} <span className="text-base font-bold text-[#53665C]">/ {stats.visitsThisWeek}</span>
          </div>
          <div className="text-[11px] text-[#53665C] mt-0.5">{stats.totalVisits} all-time visits</div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E6DCC4] p-4 shadow-xs">
          <div className="flex items-center justify-between text-[#53665C] mb-1">
            <span className="text-xs font-bold">Repeat Customers</span>
            <Repeat className="w-4 h-4 text-[#0F4A33]" />
          </div>
          <div className="text-2xl font-black text-[#0F4A33]">{stats.repeatPercent}%</div>
          <div className="text-[11px] text-[#53665C] mt-0.5">2+ verified visits</div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E6DCC4] p-4 shadow-xs">
          <div className="flex items-center justify-between text-[#53665C] mb-1">
            <span className="text-xs font-bold">Rewards Redeemed</span>
            <Gift className="w-4 h-4 text-[#E8541F]" />
          </div>
          <div className="text-2xl font-black text-[#E8541F]">{stats.rewardsRedeemed}</div>
          <div className="text-[11px] text-[#53665C] mt-0.5">Free tiffins served</div>
        </div>
      </div>

      {/* Top 5 Items Chart */}
      <section className="rounded-2xl bg-white border border-[#E6DCC4] p-4 shadow-xs">
        <div className="mb-3">
          <h2 className="text-sm font-extrabold text-[#1B2A22]">Top 5 Ordered Items</h2>
          <p className="text-xs text-[#53665C]">By quantity ordered across recorded visits</p>
        </div>

        {stats.topItems.length === 0 ? (
          <div className="h-44 flex items-center justify-center text-xs text-[#53665C]">
            No visit items recorded yet.
          </div>
        ) : (
          <div className="w-full h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.topItems} margin={{ top: 8, right: 12, left: -18, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6DCC4" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: '#1B2A22' }}
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                  height={48}
                />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#53665C' }} />
                <Tooltip
                  formatter={(value) => [`${value} orders`, 'Count']}
                  labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ''}
                  contentStyle={{
                    borderRadius: '12px',
                    borderColor: '#E6DCC4',
                    backgroundColor: '#FFF9EC',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#0F4A33" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      {/* CSV Exports */}
      <section className="rounded-2xl bg-white border border-[#E6DCC4] p-4 shadow-xs space-y-3">
        <div>
          <h2 className="text-sm font-extrabold text-[#1B2A22]">Export Data (CSV)</h2>
          <p className="text-xs text-[#53665C]">Download customer directory or visit logs for Excel/Sheets.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleExportCustomers}
            className="min-h-[46px] px-4 rounded-xl bg-[#0F4A33] hover:bg-[#0A3424] text-[#F5B90A] text-xs font-extrabold inline-flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Customers CSV
          </button>
          <button
            type="button"
            onClick={handleExportVisits}
            className="min-h-[46px] px-4 rounded-xl bg-[#FFF9EC] hover:bg-[#FEF3C7] border border-[#0F4A33]/30 text-[#0F4A33] text-xs font-extrabold inline-flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Visits CSV
          </button>
        </div>
      </section>
    </div>
  );
}
