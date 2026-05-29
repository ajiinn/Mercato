'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useStore } from '@/store/useStore';
import { Order } from '@/data/mockData';
import { motion } from 'framer-motion';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Tag, 
  ArrowRight, 
  CheckCircle, 
  CreditCard, 
  Globe, 
  ChevronLeft
} from 'lucide-react';

interface CartDrawerProps {
  onClose: () => void;
}

export default function CartDrawer({ onClose }: CartDrawerProps) {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    activeCoupon, 
    applyCoupon, 
    removeCoupon, 
    placeOrder 
  } = useStore();

  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [couponCode, setCouponCode] = useState('');
  
  // Checkout Form State
  const [shippingDetails, setShippingDetails] = useState({
    name: 'Ajith Kumar',
    email: 'ajith.k@keralamail.in',
    street: 'G-2, Kovilakam Residency, Nadakkavu',
    city: 'Kozhikode',
    state: 'Kerala',
    zip: '673011',
    country: 'India'
  });
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [placedOrderInfo, setPlacedOrderInfo] = useState<Order | null>(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = activeCoupon ? (subtotal * activeCoupon.discountPercent) / 100 : 0;
  const shippingFee = cart.length > 0 ? 150 : 0;
  const finalTotal = Math.max(0, subtotal - discount + shippingFee);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const success = applyCoupon(couponCode);
    if (success) setCouponCode('');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingDetails.name || !shippingDetails.email || !shippingDetails.street) {
      alert('Please fill out all required fields.');
      return;
    }
    const order = placeOrder(shippingDetails, paymentMethod);
    if (order) {
      setPlacedOrderInfo(order);
      setStep('success');
    }
  };

  const handleClose = () => {
    onClose();
    // Reset steps after slide-out completes
    setTimeout(() => {
      setStep('cart');
      setPlacedOrderInfo(null);
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs"
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
        className="relative w-full max-w-md h-full bg-white dark:bg-zinc-900 shadow-2xl border-l border-slate-100 dark:border-zinc-800 flex flex-col z-10"
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button 
                onClick={() => setStep('cart')}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {step === 'cart' ? `Shopping Cart (${cartCount})` : 
               step === 'checkout' ? 'Shipping & Payment' : 'Order Placed!'}
            </h2>
          </div>
          <button 
            onClick={handleClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 dark:text-zinc-500 hover:text-slate-600 dark:hover:text-zinc-300 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* STEP 1: CART LISTING */}
        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
                  <div className="h-16 w-16 bg-slate-55 dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-zinc-500 mb-4">
                    <ShoppingBag className="h-8 w-8 stroke-1" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-zinc-200">Your cart is empty</h3>
                  <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1 max-w-[220px]">
                    Go browse the shop catalog to add items here.
                  </p>
                  <button 
                    onClick={handleClose}
                    className="mt-6 px-4 py-2 bg-brand-600 text-white rounded-lg text-xs font-semibold hover:bg-brand-700 transition-colors shadow-md shadow-brand-500/10"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div 
                    key={`${item.product.id}-${idx}`}
                    className="flex gap-4 border-b border-slate-50 dark:border-zinc-800/40 pb-4 last:border-0"
                  >
                    {/* Product Image */}
                    <div className="h-20 w-20 rounded-xl overflow-hidden bg-slate-100 dark:bg-zinc-800 shrink-0 border border-slate-100 dark:border-zinc-800 relative">
                      <Image 
                        src={item.product.images[0]} 
                        alt={item.product.title} 
                        fill
                        sizes="80px"
                        className="object-cover object-center"
                      />
                    </div>
                    {/* Item Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate">
                        {item.product.title}
                      </h4>
                      <p className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold mt-0.5">
                        ₹{item.product.price.toLocaleString('en-IN')}
                      </p>
                      
                      {/* Configurations */}
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {item.selectedColor && (
                          <span className="text-[9px] bg-slate-100 dark:bg-zinc-850 px-2 py-0.5 rounded text-slate-600 dark:text-zinc-400 font-medium">
                            Color: {item.selectedColor}
                          </span>
                        )}
                        {item.selectedSize && (
                          <span className="text-[9px] bg-slate-100 dark:bg-zinc-850 px-2 py-0.5 rounded text-slate-600 dark:text-zinc-400 font-medium">
                            Size: {item.selectedSize}
                          </span>
                        )}
                        {item.selectedSpec && (
                          <span className="text-[9px] bg-slate-100 dark:bg-zinc-850 px-2 py-0.5 rounded text-slate-600 dark:text-zinc-400 font-medium">
                            Spec: {item.selectedSpec}
                          </span>
                        )}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1 border border-slate-200 dark:border-zinc-800 rounded-lg p-0.5">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedSize, item.selectedSpec)}
                            className="p-1 text-slate-500 hover:text-brand-650 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-mono font-semibold px-2 text-slate-800 dark:text-zinc-200">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize, item.selectedSpec)}
                            className="p-1 text-slate-500 hover:text-brand-650 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize, item.selectedSpec)}
                          className="text-slate-400 hover:text-rose-500 p-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/30 p-6 space-y-4">
                {/* Coupon Code Input */}
                {activeCoupon ? (
                  <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/20 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    <span className="flex items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-emerald-500" />
                      Coupon Applied: {activeCoupon.code} (-{activeCoupon.discountPercent}%)
                    </span>
                    <button 
                      onClick={removeCoupon}
                      className="text-[10px] text-emerald-650 dark:text-emerald-400 hover:underline font-bold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCouponSubmit} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter Promo Code (e.g. MERCATO10)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                    />
                    <button
                      type="submit"
                      className="bg-slate-900 text-white dark:bg-zinc-850 dark:hover:bg-zinc-800 hover:bg-slate-850 px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {/* Subtotals & Fees */}
                <div className="space-y-2 text-xs font-medium text-slate-650 dark:text-zinc-400">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-slate-900 dark:text-white">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {activeCoupon && (
                    <div className="flex justify-between text-emerald-650 dark:text-emerald-400">
                      <span>Discount ({activeCoupon.discountPercent}%)</span>
                      <span>-₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Flat Shipping</span>
                    <span className="text-slate-900 dark:text-white">₹{shippingFee.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="border-t border-slate-200/60 dark:border-zinc-800 pt-2 flex justify-between text-sm font-extrabold text-slate-900 dark:text-white">
                    <span>Est. Total</span>
                    <span className="text-brand-600 dark:text-brand-400">₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  onClick={() => setStep('checkout')}
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-xl py-3 text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT FORM */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 no-scrollbar">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Shipping Address
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingDetails.name}
                    onChange={(e) => setShippingDetails({...shippingDetails, name: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={shippingDetails.email}
                    onChange={(e) => setShippingDetails({...shippingDetails, email: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase mb-1">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingDetails.street}
                    onChange={(e) => setShippingDetails({...shippingDetails, street: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.city}
                      onChange={(e) => setShippingDetails({...shippingDetails, city: e.target.value})}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase mb-1">
                      State / Region *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.state}
                      onChange={(e) => setShippingDetails({...shippingDetails, state: e.target.value})}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase mb-1">
                      Zip / Postal Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.zip}
                      onChange={(e) => setShippingDetails({...shippingDetails, zip: e.target.value})}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase mb-1">
                      Country *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.country}
                      onChange={(e) => setShippingDetails({...shippingDetails, country: e.target.value})}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100 dark:bg-zinc-800 my-2" />

              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Payment Method
              </h3>
              
              <div className="grid grid-cols-3 gap-2">
                {['Credit Card', 'PayPal', 'Crypto'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                      paymentMethod === method 
                        ? 'border-brand-500 text-brand-650 bg-brand-50/20 dark:border-brand-500 dark:text-brand-400 dark:bg-brand-950/20 font-bold' 
                        : 'border-slate-200 dark:border-zinc-850 text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850/50'
                    }`}
                  >
                    {method === 'Credit Card' ? <CreditCard className="h-4 w-4 mb-1.5" /> : 
                     method === 'Crypto' ? <Globe className="h-4 w-4 mb-1.5" /> : 
                     <ShoppingBag className="h-4 w-4 mb-1.5" />}
                    <span className="text-[10px] leading-tight">{method}</span>
                  </button>
                ))}
              </div>

              {paymentMethod === 'Crypto' && (
                <div className="bg-amber-50 dark:bg-amber-950/25 border border-amber-500/20 rounded-xl p-3 text-[10px] text-amber-800 dark:text-amber-300 font-semibold leading-relaxed">
                  Notice: Placing a simulated cryptocurrency transaction flags this order for secondary compliance approval (84% Risk Rating Simulation).
                </div>
              )}
            </div>

            {/* Sticky checkout summary */}
            <div className="border-t border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/30 p-6 space-y-3">
              <div className="flex justify-between text-xs font-medium text-slate-650 dark:text-zinc-400">
                <span>Items Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-slate-900 dark:text-white">
                <span>Final Amount Charged</span>
                <span>₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-xl py-3 text-xs font-bold transition-colors shadow-lg shadow-brand-500/20"
              >
                Place Simulated Order (₹{finalTotal.toLocaleString('en-IN')})
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER SUCCESS */}
        {step === 'success' && placedOrderInfo && (
          <div className="flex-1 flex flex-col justify-between p-6 overflow-y-auto no-scrollbar">
            <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-8">
              <div className="h-16 w-16 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl flex items-center justify-center text-emerald-55 mb-6 animate-pulse">
                <CheckCircle className="h-10 w-10 text-emerald-500" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Simulated Purchase Complete!
              </h3>
              <p className="text-[11px] text-slate-400 dark:text-zinc-500 mt-2 font-semibold">
                Order ID: <span className="font-mono text-brand-600 dark:text-brand-400">{placedOrderInfo.id}</span>
              </p>
              
              <div className="border border-slate-100 dark:border-zinc-800 rounded-xl p-4 bg-slate-50/50 dark:bg-zinc-900/30 w-full mt-6 text-left space-y-3">
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-zinc-400">
                  <span className="font-bold">Shipping to:</span>
                  <span className="text-slate-900 dark:text-white truncate max-w-[160px]">{placedOrderInfo.customerName}</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-zinc-400">
                  <span className="font-bold">Method:</span>
                  <span className="text-slate-900 dark:text-white">{paymentMethod}</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-zinc-400">
                  <span className="font-bold">Total Paid:</span>
                  <span className="text-slate-900 dark:text-white font-bold">₹{placedOrderInfo.total.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-zinc-400">
                  <span className="font-bold">Risk Audit Score:</span>
                  <span className={`font-mono font-bold ${placedOrderInfo.riskScore > 50 ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {placedOrderInfo.riskScore}/100
                  </span>
                </div>
              </div>
              
              <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-6 leading-relaxed">
                This transaction has updated live inventory and vendor sales metrics in real-time. Navigate to the <strong>Vendor Dashboard</strong> or <strong>Platform Admin</strong> personas via the header to verify!
              </p>
            </div>

            <button
              onClick={handleClose}
              className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-white rounded-xl py-3 text-xs font-bold transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
