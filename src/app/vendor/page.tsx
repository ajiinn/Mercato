'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useStore } from '@/store/useStore';
import { MOCK_AI_INSIGHTS, RestockAlert, OrderItem } from '@/data/mockData';
import { 
  BarChart3, 
  Store, 
  TrendingUp, 
  AlertTriangle, 
  Trash2, 
  Plus, 
  Edit3, 
  RefreshCcw, 
  X, 
  Package, 
  CheckCircle,
  FileText,
  DollarSign
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip,
  CartesianGrid
} from 'recharts';

export default function VendorDashboard() {
  const { 
    vendors, 
    products, 
    orders,
    selectedVendorId, 
    setSelectedVendorId,
    addMockProduct,
    updateMockProduct,
    deleteMockProduct,
    addNotification
  } = useStore();

  const [mounted, setMounted] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Add Product Form State
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    price: 99,
    category: 'electronics',
    stock: 20,
    tagsString: 'wireless, modern'
  });

  // Edit stock inline
  const [editingStockId, setEditingStockId] = useState<string | null>(null);
  const [editingStockVal, setEditingStockVal] = useState<number>(0);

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

  const activeVendor = vendors.find(v => v.id === selectedVendorId) || vendors[0];
  const vendorProducts = products.filter(p => p.vendorId === activeVendor.id);
  
  // Find orders containing this vendor's items
  const vendorOrders = orders.filter(o => o.vendorIds.includes(activeVendor.id));

  // Compute revenue and sales
  const salesCount = activeVendor.sales;
  const revenueVal = activeVendor.revenue;
  const aov = salesCount > 0 ? Math.round(revenueVal / salesCount) : 0;

  // Generate dynamic chart data based on vendor revenue (simulating 5 months progression)
  const monthlyRevenueMultiplier = [0.15, 0.18, 0.22, 0.20, 0.25];
  const chartData = [
    { name: 'Jan', Sales: Math.round(revenueVal * monthlyRevenueMultiplier[0]) },
    { name: 'Feb', Sales: Math.round(revenueVal * monthlyRevenueMultiplier[1]) },
    { name: 'Mar', Sales: Math.round(revenueVal * monthlyRevenueMultiplier[2]) },
    { name: 'Apr', Sales: Math.round(revenueVal * monthlyRevenueMultiplier[3]) },
    { name: 'May', Sales: Math.round(revenueVal * monthlyRevenueMultiplier[4]) }
  ];

  // AI insights & alerts for this vendor
  const vendorAI = MOCK_AI_INSIGHTS.vendor[activeVendor.id as 'apex' | 'loom'] || { predictedRevenueNextMonth: 0, confidenceScore: 0, trends: [], restockAlerts: [] };

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.title || !newProduct.description) return;
    
    addMockProduct({
      title: newProduct.title,
      description: newProduct.description,
      price: newProduct.price,
      category: newProduct.category,
      stock: newProduct.stock,
      tags: newProduct.tagsString.split(',').map(s => s.trim()).filter(Boolean),
      vendorId: activeVendor.id,
      vendorName: activeVendor.name,
      images: ['https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&auto=format&fit=crop&q=80']
    });

    setShowAddModal(false);
    setNewProduct({
      title: '',
      description: '',
      price: 99,
      category: 'electronics',
      stock: 20,
      tagsString: 'wireless, modern'
    });
  };

  const handleUpdateStock = (productId: string) => {
    updateMockProduct(productId, { stock: editingStockVal });
    setEditingStockId(null);
  };

  const handleRestockAlert = (productId: string, restockAmt: number) => {
    const prod = products.find(p => p.id === productId);
    if (prod) {
      updateMockProduct(productId, { stock: prod.stock + restockAmt });
      addNotification(`Restocked ${restockAmt} units for ${prod.title}.`, 'success');
    }
  };

  return (
    <div className="flex-1 space-y-8 pb-16 animate-fade-in-up">
      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Store className="h-6 w-6 text-brand-600 dark:text-brand-400" />
            Vendor Panel
          </h1>
          <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">
            Manage your store inventory, monitor sales, and audit performance telemetry
          </p>
        </div>

        {/* Vendor Selector Dropdown */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Active Vendor:</span>
          <select
            value={selectedVendorId}
            onChange={(e) => setSelectedVendorId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white shadow-sm"
          >
            {vendors.map(v => (
              <option key={v.id} value={v.id}>{v.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Metric 1 */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-850 p-5 shadow-sm space-y-1">
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span>Total Units Sold</span>
            <Package className="h-4.5 w-4.5 text-brand-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {salesCount.toLocaleString()}
          </p>
          <div className="text-[10px] text-slate-450 dark:text-zinc-500 font-semibold font-mono">
            {vendorProducts.length} items in active catalog
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-850 p-5 shadow-sm space-y-1">
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span>Gross Revenue</span>
            <DollarSign className="h-4.5 w-4.5 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-emerald-655 dark:text-emerald-450">
            ₹{revenueVal.toLocaleString('en-IN')}
          </p>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-500 font-semibold font-mono">
            Joined platform: {activeVendor.joinedDate}
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-850 p-5 shadow-sm space-y-1">
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span>Avg Order Value (AOV)</span>
            <TrendingUp className="h-4.5 w-4.5 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            ₹{aov.toLocaleString('en-IN')}
          </p>
          <div className="text-[10px] text-slate-450 dark:text-zinc-500 font-semibold font-mono">
            Across {vendorOrders.length} processed orders
          </div>
        </div>
      </div>

      {/* Charts & Restock Alerts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Recharts (8 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-550 flex items-center gap-2">
            <BarChart3 className="h-4.5 w-4.5 text-brand-655" />
            Revenue Progression Chart
          </h2>

          <div className="h-64 w-full text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--color-text-muted)" />
                <YAxis stroke="var(--color-text-muted)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    color: 'var(--foreground)'
                  }}
                  itemStyle={{ color: '#8b5cf6', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="Sales" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: AI alerts (4 cols) */}
        <div className="lg:col-span-4 bg-slate-50 dark:bg-zinc-900/30 border border-slate-100 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555 flex items-center gap-1.5">
            <AlertTriangle className="h-4.5 w-4.5 text-amber-500" />
            Inventory Stock Alerts
          </h2>

          <div className="space-y-3 max-h-64 overflow-y-auto no-scrollbar">
            {vendorAI.restockAlerts.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-450 dark:text-zinc-500 flex flex-col items-center justify-center gap-1.5 h-full">
                <CheckCircle className="h-6 w-6 text-emerald-500 animate-bounce" />
                <span>All stock items are healthy</span>
              </div>
            ) : (
              vendorAI.restockAlerts.map((alert: RestockAlert) => (
                <div 
                  key={alert.productId}
                  className="bg-white dark:bg-zinc-900 border border-amber-500/25 p-3.5 rounded-xl space-y-3"
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200 line-clamp-1">{alert.title}</h4>
                    <div className="flex gap-2 text-[10px] text-slate-455 mt-1 font-semibold">
                      <span>Stock: <strong className="text-rose-500">{alert.currentStock}</strong></span>
                      <span>•</span>
                      <span>Recommended: <strong>+{alert.recommendedRestock}</strong></span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRestockAlert(alert.productId, alert.recommendedRestock)}
                    className="w-full text-[10px] font-bold text-white bg-amber-500 hover:bg-amber-600 rounded-lg py-1.5 flex items-center justify-center gap-1 transition-colors"
                  >
                    <RefreshCcw className="h-3 w-3" />
                    <span>Trigger Recommended Restock</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Catalog inventory table */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555">
              Active Store Inventory Catalog
            </h2>
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">Edit stock levels inline or add/delete items</p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1 bg-slate-900 hover:bg-slate-800 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs font-bold transition-all w-full sm:w-auto text-center justify-center active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span>List New Product</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-xs text-left text-slate-655 dark:text-zinc-350">
            <thead>
              <tr className="border-b border-slate-100 dark:border-zinc-850 text-[10px] font-bold text-slate-400 uppercase">
                <th className="py-3 px-2">Image</th>
                <th className="py-3 px-2">Title</th>
                <th className="py-3 px-2">Price</th>
                <th className="py-3 px-2">Stock Level</th>
                <th className="py-3 px-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-zinc-850/60 font-medium">
              {vendorProducts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-850/20 transition-colors">
                  <td className="py-3 px-2">
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-slate-100 dark:border-zinc-800">
                      <Image 
                        src={p.images[0] || 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop&q=60'} 
                        alt={p.title} 
                        fill 
                        className="object-cover" 
                        sizes="40px"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <div className="font-bold text-slate-800 dark:text-zinc-200">{p.title}</div>
                    <div className="text-[9px] text-slate-400 truncate max-w-[150px]">{p.category.toUpperCase()}</div>
                  </td>
                  <td className="py-3 px-2 font-mono font-bold text-slate-855 dark:text-zinc-150">₹{p.price.toLocaleString('en-IN')}</td>
                  
                  {/* Inline edit stock */}
                  <td className="py-3 px-2">
                    {editingStockId === p.id ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={editingStockVal}
                          onChange={(e) => setEditingStockVal(Number(e.target.value))}
                          className="w-14 rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white font-mono"
                        />
                        <button 
                          onClick={() => handleUpdateStock(p.id)}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-lg"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <span className={`font-mono font-bold ${p.stock <= 5 ? 'text-rose-500 font-extrabold animate-pulse' : 'text-slate-800 dark:text-zinc-200'}`}>
                          {p.stock} units
                        </span>
                        <button 
                          onClick={() => { setEditingStockId(p.id); setEditingStockVal(p.stock); }}
                          className="p-1 rounded text-slate-400 hover:text-brand-655"
                        >
                          <Edit3 className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </td>
                  
                  <td className="py-3 px-2 text-right">
                    <button
                      onClick={() => deleteMockProduct(p.id)}
                      className="text-slate-400 hover:text-rose-500 p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                      title="Remove product"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vendor orders panel */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4">
        <div>
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555 flex items-center gap-1.5">
            <FileText className="h-4.5 w-4.5 text-slate-405" />
            Vendor Incoming Orders
          </h2>
          <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">Orders containing items manufactured by your vendor profile</p>
        </div>

        <div className="overflow-x-auto">
          {vendorOrders.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 dark:text-zinc-500">
              No orders received yet.
            </div>
          ) : (
            <table className="w-full min-w-[800px] text-xs text-left text-slate-655 dark:text-zinc-350">
              <thead>
                <tr className="border-b border-slate-100 dark:border-zinc-850 text-[10px] font-bold text-slate-400 uppercase">
                  <th className="py-3 px-2">Order ID</th>
                  <th className="py-3 px-2">Customer</th>
                  <th className="py-3 px-2">Vendor Items</th>
                  <th className="py-3 px-2">Order Status</th>
                  <th className="py-3 px-2 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-zinc-850/60 font-medium">
                {vendorOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-55/50 dark:hover:bg-zinc-850/20">
                    <td className="py-3 px-2 font-mono font-bold text-brand-655 dark:text-brand-400">{o.id}</td>
                    <td className="py-3 px-2">
                      <div className="font-bold text-slate-800 dark:text-zinc-200">{o.customerName}</div>
                      <div className="text-[9px] text-slate-400 font-mono">{o.customerEmail}</div>
                    </td>
                    <td className="py-3 px-2">
                      {o.items.map((item: OrderItem, idx: number) => (
                        <div key={idx} className="text-[11px] leading-tight">
                          • {item.title} (x{item.quantity})
                        </div>
                      ))}
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${
                        o.status === 'Delivered' ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-350' :
                        o.status === 'Shipped' ? 'bg-indigo-50 border-indigo-200 text-indigo-800 dark:bg-indigo-950/20 dark:text-indigo-350' :
                        'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/20 dark:text-amber-350 animate-pulse'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right text-[10px] text-slate-400 font-mono">
                      {new Date(o.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal: List New Product */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div onClick={() => setShowAddModal(false)} className="absolute inset-0 bg-slate-900/60 dark:bg-black/85 backdrop-blur-xs" />
          
          <div className="relative w-full max-w-md rounded-2xl border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-2xl overflow-hidden z-10 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Store className="h-4.5 w-4.5 text-brand-600" />
                List New Catalog Product
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-650"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleAddProductSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mechanical Keycaps"
                  value={newProduct.title}
                  onChange={(e) => setNewProduct({...newProduct, title: e.target.value})}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Product Description</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Detailed layout parameters..."
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white font-semibold"
                  >
                    <option value="electronics">Electronics (Tech)</option>
                    <option value="fashion">Fashion (Apparel)</option>
                    <option value="crafts">Artisan Crafts</option>
                    <option value="beauty">Luxe Beauty</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Price (₹)</label>
                  <input
                    type="number"
                    min="1"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: Number(e.target.value)})}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Initial Stock</label>
                  <input
                    type="number"
                    min="1"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({...newProduct, stock: Number(e.target.value)})}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Tags (Comma-separated)</label>
                  <input
                    type="text"
                    value={newProduct.tagsString}
                    onChange={(e) => setNewProduct({...newProduct, tagsString: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-xl py-2.5 text-xs font-bold transition-all shadow-lg shadow-brand-500/20 mt-4 active:scale-95"
              >
                Submit New Product Listing
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
