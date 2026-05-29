'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { MOCK_CATEGORIES } from '@/data/mockData';
import { 
  ArrowRight, 
  Star, 
  Heart, 
  Zap, 
  CheckCircle, 
  Sparkles,
  TrendingUp,
  Store
} from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { products, addToCart, toggleWishlist, wishlist } = useStore();
  const [mounted, setMounted] = useState(false);

  // Flash Sale Countdown Timer (Simulating offset hours)
  const [timeLeft, setTimeLeft] = useState({ hr: 3, min: 59, sec: 59 });

  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 0);
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.sec > 0) return { ...prev, sec: prev.sec - 1 };
        if (prev.min > 0) return { hr: prev.hr, min: prev.min - 1, sec: 59 };
        if (prev.hr > 0) return { hr: prev.hr - 1, min: 59, sec: 59 };
        clearInterval(interval);
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  const featuredProducts = products.filter(p => p.isFeatured);
  const trendingProducts = products.filter(p => p.isTrending);
  const flashSaleProducts = products.filter(p => p.isFlashSale);

  const isInWishlist = (id: string) => wishlist.includes(id);

  return (
    <div className="flex-1 space-y-16 pb-12 animate-fade-in-up">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white dark:bg-zinc-950 dark:border dark:border-zinc-800/80 shadow-xl">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/60 via-violet-950/20 to-transparent z-0 pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-5xl px-8 py-16 sm:px-12 sm:py-20 lg:px-16 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              SaaS Multi-Vendor ecosystem
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
              Curated items from <br />
              <span className="bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">
                Kozhikode Artisans & Malabar Tech Labs
              </span>
            </h1>
            
            <p className="text-slate-350 text-sm sm:text-base leading-relaxed max-w-md mx-auto md:mx-0">
              Mercato brings Kozhikode&apos;s finest creators under one premium store checkout. Experience zero-friction SaaS transactions, smart order risk routing, and real-time inventory monitoring.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
              <Link 
                href="/products" 
                className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 rounded-xl px-5 py-3 text-xs font-bold transition-all shadow-lg hover:shadow-white/5 active:scale-95"
              >
                <span>Browse Marketplace</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link 
                href="/vendor" 
                className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 hover:bg-slate-800 text-slate-100 hover:text-white rounded-xl px-5 py-3 text-xs font-bold transition-all active:scale-95"
              >
                <Store className="h-4 w-4 text-brand-400" />
                <span>Vendor Dashboard</span>
              </Link>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-sm md:max-w-md aspect-square relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 hidden md:block">
            <Image 
              src="https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&auto=format&fit=crop&q=80" 
              alt="Premium marketplace products" 
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover select-none pointer-events-none"
            />
            <div className="absolute bottom-4 left-4 right-4 glass-panel border border-white/10 rounded-xl p-4 text-left shadow-lg text-slate-900 dark:text-white">
              <div className="flex items-center gap-2 text-xs font-bold text-brand-655 dark:text-brand-400">
                <TrendingUp className="h-4 w-4" />
                <span>HOT SELLER</span>
              </div>
              <p className="text-[11px] font-medium text-slate-600 dark:text-zinc-300 mt-1">
                Signature Kozhikodan Halwa leading platform sales with 1420+ purchases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Categories Navigation */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Shop by Category</h2>
            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Discover curated selections by domain expertise</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MOCK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => router.push(`/products?category=${cat.id}`)}
              className="group relative h-40 rounded-2xl overflow-hidden border border-slate-100 dark:border-zinc-800/80 shadow-sm hover:shadow-md transition-all text-left"
            >
              {/* Image background with overlay */}
              <Image 
                src={cat.image} 
                alt={cat.name} 
                fill
                sizes="(max-width: 768px) 50vw, 250px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent z-10" />
              
              <div className="absolute bottom-4 left-4 right-4 text-white z-20">
                <span className="text-[9px] bg-brand-500/20 text-brand-200 border border-brand-400/20 rounded-full px-2 py-0.5 font-bold uppercase">
                  {cat.count} Items
                </span>
                <h3 className="text-xs font-extrabold tracking-tight mt-1.5 group-hover:text-brand-300 transition-colors">
                  {cat.name}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Live Flash Sale Component (with ticking countdown!) */}
      {flashSaleProducts.length > 0 && (
        <section className="relative rounded-2xl border border-amber-500/20 bg-amber-500/5 dark:bg-amber-950/10 overflow-hidden p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 px-3 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
              <Zap className="h-3.5 w-3.5 fill-current" />
              Flash Sale ending soon
            </div>
            
            <h2 className="text-2xl font-black tracking-tight text-slate-800 dark:text-zinc-150">
              Limited-Time Super Deals
            </h2>
            
            {/* Timer Display */}
            <div className="flex justify-center md:justify-start items-center gap-2">
              <div className="bg-slate-900 text-white dark:bg-zinc-850 px-3 py-2 rounded-xl text-center shadow font-mono text-sm font-bold min-w-[40px]">
                {String(timeLeft.hr).padStart(2, '0')}
              </div>
              <span className="font-bold text-slate-800 dark:text-zinc-150">:</span>
              <div className="bg-slate-900 text-white dark:bg-zinc-850 px-3 py-2 rounded-xl text-center shadow font-mono text-sm font-bold min-w-[40px]">
                {String(timeLeft.min).padStart(2, '0')}
              </div>
              <span className="font-bold text-slate-800 dark:text-zinc-150">:</span>
              <div className="bg-slate-900 text-white dark:bg-zinc-850 px-3 py-2 rounded-xl text-center shadow font-mono text-sm font-bold min-w-[40px]">
                {String(timeLeft.sec).padStart(2, '0')}
              </div>
            </div>
            
            <p className="text-slate-450 dark:text-zinc-400 text-xs">
              Take an extra 10% off at checkout using coupon code <strong className="font-mono text-brand-655 dark:text-brand-400">MERCATO10</strong>.
            </p>
          </div>

          <div className="w-full md:flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {flashSaleProducts.slice(0, 2).map((product) => {
              const discountPercent = product.originalPrice 
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;

              return (
                <div 
                  key={product.id} 
                  className="bg-white dark:bg-zinc-900 rounded-xl border border-slate-100 dark:border-zinc-800 p-4 flex gap-4 shadow-sm hover:shadow-md transition-shadow relative"
                >
                  {/* Image */}
                  <div className="h-16 w-16 rounded-lg overflow-hidden shrink-0 bg-slate-50 dark:bg-zinc-855 relative">
                    <Image 
                      src={product.images[0]} 
                      alt={product.title} 
                      fill
                      sizes="64px"
                      className="object-cover" 
                    />
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate">
                        {product.title}
                      </h3>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white">₹{product.price.toLocaleString('en-IN')}</span>
                        {product.originalPrice && (
                          <span className="text-[10px] text-slate-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                        )}
                      </div>
                    </div>
                    
                    <button
                      onClick={() => {
                        addToCart({ product, quantity: 1 });
                      }}
                      className="mt-2 text-[10px] font-bold text-white bg-amber-500 hover:bg-amber-600 px-3 py-1.5 rounded-lg transition-colors text-center w-full shadow-sm"
                    >
                      Quick Add
                    </button>
                  </div>

                  {discountPercent > 0 && (
                    <span className="absolute top-2 right-2 text-[9px] font-extrabold text-amber-800 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-300 px-2 py-0.5 rounded-full uppercase">
                      -{discountPercent}% OFF
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Featured Products Grid */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Featured Selection</h2>
          <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Premium design, high-quality components, master craftwork</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div 
              key={product.id}
              className="group bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
            >
              {/* Product Gallery Overlay */}
              <div className="aspect-square w-full overflow-hidden bg-slate-50 dark:bg-zinc-850 relative">
                <Image 
                  src={product.images[0]} 
                  alt={product.title} 
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                />
                
                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`absolute top-3 right-3 p-2 rounded-xl border backdrop-blur-md shadow-sm transition-all active:scale-90 z-10 ${
                    isInWishlist(product.id)
                      ? 'bg-rose-50 border-rose-100 text-rose-500 dark:bg-rose-950/20 dark:border-rose-900/30'
                      : 'bg-white/80 border-slate-100 text-slate-450 hover:text-rose-500 dark:bg-zinc-900/80 dark:border-zinc-800'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                </button>
 
                {/* Vendor tag */}
                <div className="absolute bottom-3 left-3 bg-slate-900/75 dark:bg-zinc-900/80 text-white rounded-lg px-2.5 py-1 text-[9px] font-bold tracking-wide uppercase backdrop-blur-md select-none border border-white/5 z-10">
                  {product.vendorName.split(' ')[0]}
                </div>
              </div>

              {/* Description */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-[10px] font-extrabold text-slate-800 dark:text-zinc-300">{product.rating}</span>
                    <span className="text-[9px] text-slate-400 dark:text-zinc-500">({product.reviewCount})</span>
                  </div>
                  
                  <Link href={`/products/${product.id}`} className="block">
                    <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-200 hover:text-brand-655 dark:hover:text-brand-400 line-clamp-1">
                      {product.title}
                    </h3>
                  </Link>
                  <p className="text-[10px] text-slate-450 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-50 dark:border-zinc-800/40 pt-3">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">₹{product.price.toLocaleString('en-IN')}</span>
                    {product.originalPrice && (
                      <span className="text-[10px] text-slate-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                  
                  <button
                    onClick={() => {
                      addToCart({ product, quantity: 1 });
                    }}
                    className="bg-brand-600 hover:bg-brand-700 text-white rounded-lg px-3 py-1.5 text-[10px] font-bold transition-all shadow-md shadow-brand-500/10 active:scale-95"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Trending Grid & Features */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Trending Lists */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Trending on Platform</h2>
            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">High purchase volume items popular this week</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trendingProducts.map((product) => (
              <div 
                key={product.id}
                className="flex items-center gap-4 bg-white dark:bg-zinc-900 rounded-xl border border-slate-100 dark:border-zinc-850 p-3 hover:shadow-md transition-shadow relative"
              >
                <div className="h-16 w-16 rounded-xl overflow-hidden shrink-0 bg-slate-50 dark:bg-zinc-850 border border-slate-100 dark:border-zinc-800 relative">
                  <Image src={product.images[0]} alt={product.title} fill sizes="64px" className="object-cover" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate hover:text-brand-655">
                      {product.title}
                    </h3>
                  </Link>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 truncate mt-0.5">By {product.vendorName}</p>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">₹{product.price.toLocaleString('en-IN')}</span>
                    <button
                      onClick={() => addToCart({ product, quantity: 1 })}
                      className="text-[9px] text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-extrabold hover:underline"
                    >
                      + Quick Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Platform AI Insights Card */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Admin Insights</h2>
            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Simulated SaaS telemetry & intelligence</p>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-brand-500/10 dark:border-brand-500/5 shadow-md flex flex-col justify-between relative overflow-hidden h-[184px]">
            {/* Ambient light bulb */}
            <div className="absolute top-2 right-2 h-16 w-16 bg-brand-500/10 rounded-full blur-xl pointer-events-none" />
            
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1 text-[10px] font-bold text-brand-650 dark:text-brand-400 uppercase tracking-wide">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                AI growth insight
              </div>
              <p className="text-xs font-medium text-slate-700 dark:text-zinc-350 leading-relaxed">
                &ldquo;Artisan sweets (Kozhikodan Halwa) sales spiked 34% after featuring in local festival catalogs. Recommend adding a dedicated &apos;Sweet Taste of Calicut&apos; banner.&rdquo;
              </p>
            </div>
            
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-zinc-800/60 pt-3">
              <span className="text-[10px] text-slate-400 dark:text-zinc-500">Updated 10m ago</span>
              <Link 
                href="/admin" 
                className="text-[10px] font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 hover:underline flex items-center gap-0.5"
              >
                <span>Platform Admin Panel</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Market Value Proposition Banner */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-slate-50 dark:bg-zinc-900/30 rounded-2xl p-6 border border-slate-100 dark:border-zinc-850">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Unified Checkout</h4>
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5 leading-relaxed">
              Buy tech, apparel, and craft furniture in a single shopping session.
            </p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Fraud Protection</h4>
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5 leading-relaxed">
              Administrative risk routing monitors for proxy emails and bot behavior.
            </p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Verified Creators</h4>
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5 leading-relaxed">
              Every vendor profile is verified by the platform administration team.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
