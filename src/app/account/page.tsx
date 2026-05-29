'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useStore } from '@/store/useStore';
import { 
  User, 
  Heart, 
  ShoppingBag, 
  MapPin, 
  Trash2, 
  Truck,
  CheckCircle,
  Clock
} from 'lucide-react';
import Link from 'next/link';

export default function AccountPage() {
  const { wishlist, products, orders, toggleWishlist, addToCart } = useStore();
  const [mounted, setMounted] = useState(false);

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

  // Get wishlist products
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  // Customer orders (Ajith Kumar is our simulated checkout buyer)
  const customerOrders = orders.filter(o => 
    o.customerName === 'Ajith Kumar' || o.customerName === 'Fathima R.' || o.customerName === 'Sandeep K.'
  );

  return (
    <div className="flex-1 space-y-10 pb-16 animate-fade-in-up">
      {/* 1. Account Banner Header */}
      <div className="bg-slate-905 dark:bg-zinc-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 dark:border-zinc-800 relative overflow-hidden flex flex-col sm:flex-row items-center gap-6 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/40 to-transparent pointer-events-none" />
        
        {/* User Avatar */}
        <div className="h-16 w-16 bg-brand-500/20 text-brand-300 rounded-full flex items-center justify-center border border-brand-400/35 relative shrink-0">
          <User className="h-8 w-8" />
        </div>

        <div className="text-center sm:text-left space-y-1">
          <h1 className="text-lg font-bold text-slate-100 dark:text-zinc-50 flex items-center justify-center sm:justify-start gap-2">
            Ajith Kumar
            <span className="text-[9px] bg-brand-500/20 text-brand-300 border border-brand-500/30 px-2 py-0.5 rounded-full uppercase tracking-wider">
              Silver Customer
            </span>
          </h1>
          <p className="text-xs text-slate-400 dark:text-zinc-400 font-mono">ajith.k@keralamail.in</p>
          <p className="text-[10px] text-slate-450 dark:text-zinc-500">Member since January 2026</p>
        </div>

        <div className="sm:ml-auto flex flex-col gap-2 items-center sm:items-end text-xs">
          <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-bold uppercase tracking-wider">Default Destination</span>
          <div className="flex items-center gap-1 text-slate-300">
            <MapPin className="h-4 w-4 text-brand-500" />
            <span>Nadakkavu, Kozhikode, Kerala</span>
          </div>
        </div>
      </div>

      {/* Grid: Wishlist & Order History side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Wishlist Catalog (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555 flex items-center gap-1.5">
              <Heart className="h-4.5 w-4.5 text-rose-500" />
              Saved Wishlist ({wishlistProducts.length})
            </h2>
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">Quick purchase items in your saved listing</p>
          </div>

          <div className="space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="py-16 text-center border border-dashed border-slate-205 dark:border-zinc-800 rounded-2xl">
                <Heart className="h-6 w-6 stroke-1 text-slate-300 dark:text-zinc-700 mx-auto mb-2" />
                <h3 className="text-xs font-semibold text-slate-800 dark:text-zinc-200">No wishlisted items</h3>
                <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">Browse shop to save products here.</p>
                <Link 
                  href="/products"
                  className="mt-4 inline-block px-3 py-1.5 bg-slate-900 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-[10px] font-bold text-white rounded-lg"
                >
                  Browse catalog
                </Link>
              </div>
            ) : (
              wishlistProducts.map((p) => (
                <div 
                  key={p.id}
                  className="flex gap-4 border border-slate-100 dark:border-zinc-850 bg-white dark:bg-zinc-900 rounded-xl p-3 relative hover:shadow-md transition-shadow"
                >
                  {/* Photo */}
                  <div className="h-16 w-16 rounded-lg overflow-hidden shrink-0 bg-slate-50 dark:bg-zinc-850 border border-slate-100 dark:border-zinc-800 relative">
                    <Image src={p.images[0]} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                  
                  {/* Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <Link href={`/products/${p.id}`}>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate hover:text-brand-655">
                          {p.title}
                        </h4>
                      </Link>
                      <span className="text-[9px] text-slate-400 font-semibold">{p.vendorName}</span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white">₹{p.price.toLocaleString('en-IN')}</span>
                      <button
                        onClick={() => addToCart({ product: p, quantity: 1 })}
                        className="text-[9px] font-bold bg-brand-600 hover:bg-brand-700 text-white rounded-lg px-2.5 py-1 transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>

                  {/* Remove Wishlist Trash icon */}
                  <button
                    onClick={() => toggleWishlist(p.id)}
                    className="absolute top-2 right-2 text-slate-350 hover:text-rose-500 p-1"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Order History (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-400 dark:text-zinc-555 flex items-center gap-1.5">
              <ShoppingBag className="h-4.5 w-4.5 text-brand-600" />
              Simulated Order History ({customerOrders.length})
            </h2>
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">Track fulfillment steps of recent marketplace purchases</p>
          </div>

          <div className="space-y-6">
            {customerOrders.length === 0 ? (
              <div className="py-16 text-center border border-dashed border-slate-205 dark:border-zinc-800 rounded-2xl">
                <ShoppingBag className="h-6 w-6 stroke-1 text-slate-350 dark:text-zinc-700 mx-auto mb-2" />
                <h3 className="text-xs font-semibold text-slate-800 dark:text-zinc-200">No orders placed yet</h3>
                <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">Add items to cart and check out inside the drawer.</p>
              </div>
            ) : (
              customerOrders.map((o) => (
                <div 
                  key={o.id}
                  className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-850 rounded-2xl p-5 shadow-sm space-y-4"
                >
                  {/* Order Top Panel */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-50 dark:border-zinc-850 pb-3 text-xs">
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Order Reference</span>
                      <span className="font-mono font-bold text-brand-655 dark:text-brand-400">{o.id}</span>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Date Purchased</span>
                      <span className="text-slate-700 dark:text-zinc-300 font-medium font-sans">
                        {new Date(o.date).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Final Total Billing</span>
                      <span className="text-slate-900 dark:text-white font-extrabold">₹{o.total.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Order items lists */}
                  <div className="space-y-2">
                    {o.items.map((item, idx: number) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 bg-brand-500 rounded-full shrink-0" />
                          <span className="font-bold text-slate-700 dark:text-zinc-300">{item.title}</span>
                          {item.color && <span className="text-[9px] bg-slate-100 dark:bg-zinc-850 text-slate-500 rounded px-1">{item.color}</span>}
                          {item.size && <span className="text-[9px] bg-slate-100 dark:bg-zinc-850 text-slate-500 rounded px-1">{item.size}</span>}
                          {item.spec && <span className="text-[9px] bg-slate-100 dark:bg-zinc-850 text-slate-500 rounded px-1">{item.spec}</span>}
                        </div>
                        <span className="font-semibold text-slate-500 dark:text-zinc-400 font-mono">
                          x{item.quantity} • ₹{item.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Shipping address details */}
                  <div className="bg-slate-50/50 dark:bg-zinc-900/30 border border-slate-100 dark:border-zinc-850 rounded-xl p-3.5 text-[11px] text-slate-600 dark:text-zinc-450 space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider mb-1">Shipping Destination</span>
                    <div className="font-bold text-slate-800 dark:text-zinc-200">{o.shippingAddress.street}</div>
                    <div>{o.shippingAddress.city}, {o.shippingAddress.state} {o.shippingAddress.zip}, {o.shippingAddress.country}</div>
                  </div>

                  {/* Visual Tracker Status Steps */}
                  <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 dark:text-zinc-555 uppercase">
                      <span>Status Timeline</span>
                      <span className={`font-extrabold ${
                        o.status === 'Delivered' ? 'text-emerald-500' :
                        o.status === 'Shipped' ? 'text-indigo-500' :
                        o.status.startsWith('Cancelled') ? 'text-rose-500' :
                        'text-amber-500 animate-pulse'
                      }`}>
                        {o.status}
                      </span>
                    </div>

                    {!o.status.startsWith('Cancelled') ? (
                      <div className="relative flex items-center justify-between">
                        {/* Connecting track line */}
                        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-105 dark:bg-zinc-800 -translate-y-1/2 z-0" />
                        <div 
                          className="absolute left-0 top-1/2 h-0.5 bg-brand-500 -translate-y-1/2 z-0 transition-all duration-500" 
                          style={{
                            width: o.status === 'Delivered' ? '100%' : o.status === 'Shipped' ? '50%' : '0%'
                          }}
                        />

                        {/* Step 1: Pending */}
                        <div className="relative z-10 flex flex-col items-center">
                          <div className={`h-6 w-6 rounded-full flex items-center justify-center border text-[9px] font-bold ${
                            o.status !== '' 
                              ? 'bg-brand-500 border-brand-500 text-white' 
                              : 'bg-white border-slate-200 text-slate-400'
                          }`}>
                            <Clock className="h-3.5 w-3.5" />
                          </div>
                          <span className="text-[9px] font-bold mt-1 text-slate-655 dark:text-zinc-400">Order Placed</span>
                        </div>

                        {/* Step 2: Shipped */}
                        <div className="relative z-10 flex flex-col items-center">
                          <div className={`h-6 w-6 rounded-full flex items-center justify-center border text-[9px] font-bold ${
                            o.status === 'Shipped' || o.status === 'Delivered'
                              ? 'bg-brand-500 border-brand-500 text-white' 
                              : 'bg-white border-slate-200 text-slate-400 dark:bg-zinc-900 dark:border-zinc-800'
                          }`}>
                            <Truck className="h-3.5 w-3.5" />
                          </div>
                          <span className="text-[9px] font-bold mt-1 text-slate-655 dark:text-zinc-400">Shipped</span>
                        </div>

                        {/* Step 3: Delivered */}
                        <div className="relative z-10 flex flex-col items-center">
                          <div className={`h-6 w-6 rounded-full flex items-center justify-center border text-[9px] font-bold ${
                            o.status === 'Delivered'
                              ? 'bg-brand-500 border-brand-500 text-white' 
                              : 'bg-white border-slate-200 text-slate-400 dark:bg-zinc-900 dark:border-zinc-800'
                          }`}>
                            <CheckCircle className="h-3.5 w-3.5" />
                          </div>
                          <span className="text-[9px] font-bold mt-1 text-slate-655 dark:text-zinc-400">Delivered</span>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-500/20 rounded-xl p-3.5 text-xs text-rose-800 dark:text-rose-350 font-bold leading-normal text-center flex items-center justify-center gap-2">
                        <span>This order was cancelled and blocked due to safety/compliance violations.</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
