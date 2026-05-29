'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useStore } from '@/store/useStore';
import { MOCK_AI_INSIGHTS, Order } from '@/data/mockData';
import { 
  ShieldAlert, 
  Terminal, 
  AlertOctagon, 
  Check, 
  X, 
  Lock, 
  Tag, 
  TrendingUp,
  Fingerprint
} from 'lucide-react';

export default function AdminDashboard() {
  const { 
    vendors, 
    products, 
    orders, 
    toggleVendorStatus, 
    addNotification,
    updateMockProduct
  } = useStore();

  const [mounted, setMounted] = useState(false);
  const [prevOrders, setPrevOrders] = useState<Order[]>(orders);
  const [localOrders, setLocalOrders] = useState<Order[]>(orders);

  if (orders !== prevOrders) {
    setPrevOrders(orders);
    setLocalOrders(orders);
  }

  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 0);
  }, []);

  if (!mounted) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  // Calculate platform totals
  const totalRevenue = vendors.reduce((acc, v) => acc + v.revenue, 0);
  const platformCommissions = Math.round(totalRevenue * 0.05); // 5% SaaS transaction fee
  const totalSales = vendors.reduce((acc, v) => acc + v.sales, 0);

  // Security logs
  const securityLogs = MOCK_AI_INSIGHTS.admin.securityAlerts;
  const growthInsights = MOCK_AI_INSIGHTS.admin.growthInsights;

  // Handle Order Audits
  const handleApproveOrder = (orderId: string) => {
    // Modify status in state
    setLocalOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Shipped', riskScore: 10 } : o));
    addNotification(`Order ${orderId} approved and pushed to logistics.`, 'success');
  };

  const handleCancelOrder = (orderId: string) => {
    const targetOrder = localOrders.find(o => o.id === orderId);
    if (!targetOrder) return;

    // Refund stock to inventory
    targetOrder.items.forEach((item) => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) {
        updateMockProduct(item.productId, { stock: prod.stock + item.quantity });
      }
    });

    setLocalOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Cancelled & Blocked' } : o));
    addNotification(`Order ${orderId} cancelled and stock returned. Fraud threat neutralised.`, 'warning');
  };

  return (
    <div className="flex-1 space-y-8 pb-16 animate-fade-in-up">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-brand-600 dark:text-brand-400" />
            Platform Administration
          </h1>
          <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">
            Global SaaS metrics monitoring, security threat logs, and order risk fraud auditing
          </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric 1 */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-850 p-5 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Ecosystem Sales Vol
          </span>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {totalSales.toLocaleString()}
          </p>
          <div className="text-[10px] text-slate-450 dark:text-zinc-500 font-semibold font-mono">
            Across {vendors.length} active stores
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-850 p-5 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Gross Merchant Sales
          </span>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </p>
          <div className="text-[10px] text-slate-450 dark:text-zinc-500 font-semibold font-mono">
            Gross merchandise value (GMV)
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-850 p-5 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Platform SaaS Commission
          </span>
          <p className="text-2xl font-black text-emerald-655 dark:text-emerald-450">
            ₹{platformCommissions.toLocaleString('en-IN')}
          </p>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-500 font-semibold font-mono">
            5% unified commission structure
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-850 p-5 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Total Inventory SKUs
          </span>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {products.length}
          </p>
          <div className="text-[10px] text-slate-450 dark:text-zinc-500 font-semibold font-mono">
            Verified listed items
          </div>
        </div>
      </div>

      {/* Security Alerts and Insights Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Security Logs (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555 flex items-center gap-1.5">
            <Terminal className="h-4.5 w-4.5 text-rose-500" />
            Security & Velocity Threat Telemetry
          </h2>

          <div className="space-y-3">
            {securityLogs.map((log, idx) => (
              <div 
                key={log.id || idx}
                className={`border rounded-xl p-3.5 flex gap-3 text-xs leading-relaxed ${
                  log.severity === 'High' 
                    ? 'border-rose-500/25 bg-rose-50/20 text-rose-800 dark:bg-rose-950/10 dark:text-rose-350' 
                    : 'border-amber-500/20 bg-amber-50/20 text-amber-800 dark:bg-amber-950/10 dark:text-amber-350'
                }`}
              >
                <AlertOctagon className={`h-5 w-5 shrink-0 mt-0.5 ${log.severity === 'High' ? 'text-rose-500 animate-pulse' : 'text-amber-500'}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between font-bold text-[10px] uppercase mb-0.5">
                    <span>Severity: {log.severity}</span>
                    <span className="font-mono text-slate-400">{log.date}</span>
                  </div>
                  <p className="font-semibold text-slate-700 dark:text-zinc-300">{log.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Platform growth recommendations (5 cols) */}
        <div className="lg:col-span-5 bg-slate-50 dark:bg-zinc-900/30 border border-slate-100 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555 flex items-center gap-1.5">
            <TrendingUp className="h-4.5 w-4.5 text-brand-600" />
            Active Platform Growth Insights
          </h2>

          <div className="space-y-4">
            {growthInsights.map((insight, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800/80 p-3.5 rounded-xl text-xs font-medium text-slate-750 dark:text-zinc-300 leading-relaxed shadow-xs"
              >
                {insight}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Fraud Audit Grid & Verification */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4">
        <div>
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555 flex items-center gap-1.5">
            <Fingerprint className="h-4.5 w-4.5 text-brand-500" />
            Risk Audits & Order Approvals
          </h2>
          <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">
            Audit simulated transactions flagged for fraud or VPN routing mismatch. Approval pushes stock changes to stores.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-xs text-left text-slate-655 dark:text-zinc-350">
            <thead>
              <tr className="border-b border-slate-100 dark:border-zinc-850 text-[10px] font-bold text-slate-400 uppercase">
                <th className="py-3 px-2">Order ID</th>
                <th className="py-3 px-2">Customer & Email</th>
                <th className="py-3 px-2">Audit Risk Score</th>
                <th className="py-3 px-2">Identified Risk Factors</th>
                <th className="py-3 px-2">Total</th>
                <th className="py-3 px-2">Status</th>
                <th className="py-3 px-2 text-right">Action Buttons</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-zinc-850/60 font-medium">
              {localOrders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-850/20 transition-colors">
                  <td className="py-3 px-2 font-mono font-bold text-brand-655 dark:text-brand-400">{o.id}</td>
                  <td className="py-3 px-2">
                    <div className="font-bold text-slate-800 dark:text-zinc-200">{o.customerName}</div>
                    <div className="text-[9px] text-slate-450 dark:text-zinc-500 font-mono">{o.customerEmail}</div>
                  </td>
                  
                  {/* Risk Meter */}
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-slate-105 dark:bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            o.riskScore > 60 ? 'bg-rose-500' :
                            o.riskScore > 30 ? 'bg-amber-500' :
                            'bg-emerald-500'
                          }`}
                          style={{ width: `${o.riskScore}%` }}
                        />
                      </div>
                      <span className={`font-mono font-bold ${
                        o.riskScore > 60 ? 'text-rose-500' :
                        o.riskScore > 30 ? 'text-amber-500' :
                        'text-emerald-500'
                      }`}>
                        {o.riskScore}%
                      </span>
                    </div>
                  </td>

                  {/* Factors */}
                  <td className="py-3 px-2 max-w-xs">
                    {o.riskFactors && o.riskFactors.length > 0 ? (
                      <div className="space-y-1">
                        {o.riskFactors.map((f: string, idx: number) => (
                          <div key={idx} className="text-[10px] text-rose-650 dark:text-rose-400 leading-tight font-semibold flex items-start gap-1">
                            <span>•</span>
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-medium italic">Clear of fraud vectors</span>
                    )}
                  </td>

                  <td className="py-3 px-2 font-mono font-bold text-slate-855 dark:text-zinc-150">₹{o.total.toLocaleString('en-IN')}</td>
                  
                  <td className="py-3 px-2">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold border ${
                      o.status === 'Delivered' ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-350' :
                      o.status === 'Shipped' ? 'bg-indigo-50 border-indigo-200 text-indigo-850 dark:bg-indigo-950/20 dark:text-indigo-350' :
                      o.status.startsWith('Cancelled') ? 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/20 dark:text-rose-350 font-extrabold' :
                      'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/20 dark:text-amber-350 animate-pulse'
                    }`}>
                      {o.status}
                    </span>
                  </td>

                  {/* Audit Actions */}
                  <td className="py-3 px-2 text-right">
                    {o.status === 'Pending Approval' ? (
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => handleApproveOrder(o.id)}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg p-1 transition-colors"
                          title="Approve Order"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleCancelOrder(o.id)}
                          className="bg-rose-500 hover:bg-rose-600 text-white rounded-lg p-1 transition-colors"
                          title="Block Fraudulent Order"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-400 italic">Audited</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lower Row: Vendor listing controls and Coupon administration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vendor Control block */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4">
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555">
              Merchant Profiles Administration
            </h2>
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">Toggle vendor platform listing credentials</p>
          </div>

          <div className="space-y-3">
            {vendors.map((vendor) => (
              <div 
                key={vendor.id}
                className="flex items-center justify-between border border-slate-50 dark:border-zinc-850 p-3 rounded-xl hover:bg-slate-50/50 dark:hover:bg-zinc-850/20 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl overflow-hidden relative shrink-0">
                    <Image src={vendor.logo} alt="" fill sizes="40px" className="object-cover" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200">{vendor.name}</h4>
                    <span className="text-[10px] text-slate-405 font-semibold">{vendor.category} • Sales: {vendor.sales}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    toggleVendorStatus(vendor.id);
                  }}
                  className="text-xs font-bold border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-1.5 text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1"
                >
                  <Lock className="h-3.5 w-3.5 text-amber-500" />
                  <span>Toggle Access</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Coupons administration */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4">
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555">
              Active Promo Coupons
            </h2>
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">Promotions configured in backend store context</p>
          </div>

          <div className="space-y-3">
            {[
              { code: 'MERCATO10', val: '10%', desc: 'Site-wide customer welcome promo' },
              { code: 'SUPERVENDOR', val: '15%', desc: 'Premium vendor affinity discount' }
            ].map((coupon) => (
              <div 
                key={coupon.code}
                className="border border-slate-50 dark:border-zinc-850 p-3.5 rounded-xl flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-brand-50 dark:bg-brand-950/20 text-brand-700 dark:text-brand-350 p-2 rounded-lg">
                    <Tag className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-zinc-200 font-mono tracking-wider">{coupon.code}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">{coupon.desc}</p>
                  </div>
                </div>

                <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-450 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1 rounded-full">
                  {coupon.val} Off
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
