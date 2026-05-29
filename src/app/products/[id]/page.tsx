'use client';

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { 
  Star, 
  Heart, 
  ShoppingCart, 
  ChevronRight, 
  HelpCircle, 
  Sparkles, 
  MessageSquare,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Boxes
} from 'lucide-react';
import Link from 'next/link';

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const productId = resolvedParams.id;
  
  const { products, addToCart, toggleWishlist, wishlist } = useStore();
  const [mounted, setMounted] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Find product
  const product = products.find(p => p.id === productId);

  // Selected configurations
  const [selectedColor, setSelectedColor] = useState(product?.variants?.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.variants?.sizes?.[0] || '');
  const [selectedSpec, setSelectedSpec] = useState(product?.variants?.specs?.[0] || '');
  const [quantity, setQuantity] = useState(1);

  // Accordions states
  const [showReviews, setShowReviews] = useState(true);
  const [showFAQs, setShowFAQs] = useState(false);

  // Adjust state during render if productId changes
  const [prevProductId, setPrevProductId] = useState(productId);
  if (productId !== prevProductId) {
    setPrevProductId(productId);
    setSelectedColor(product?.variants?.colors?.[0] || '');
    setSelectedSize(product?.variants?.sizes?.[0] || '');
    setSelectedSpec(product?.variants?.specs?.[0] || '');
    setQuantity(1);
    setActiveImageIdx(0);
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

  if (!product) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 text-center">
        <Boxes className="h-12 w-12 text-slate-300 dark:text-zinc-700 animate-bounce mb-4" />
        <h3 className="text-base font-bold text-slate-800 dark:text-zinc-200">Product Not Found</h3>
        <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">
          The requested item does not exist or has been removed from the catalog.
        </p>
        <button 
          onClick={() => router.push('/products')}
          className="mt-6 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold rounded-lg"
        >
          Return to Browse Shop
        </button>
      </div>
    );
  }

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const isInWishlist = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart({
      product,
      quantity,
      selectedColor: selectedColor || undefined,
      selectedSize: selectedSize || undefined,
      selectedSpec: selectedSpec || undefined
    });
  };

  return (
    <div className="flex-1 space-y-8 pb-16 animate-fade-in-up">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-zinc-500 font-semibold font-sans">
        <Link href="/" className="hover:text-slate-650 dark:hover:text-zinc-350">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/products" className="hover:text-slate-655 dark:hover:text-zinc-350">Products</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-slate-700 dark:text-zinc-300 truncate max-w-[120px]">{product.title}</span>
      </nav>

      {/* Main Core Layout: Gallery + Purchasing Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Image Gallery (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Main Large Display */}
          <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 dark:bg-zinc-850 border border-slate-100 dark:border-zinc-800 shadow-sm relative">
            <Image 
              src={product.images[activeImageIdx]} 
              alt={product.title} 
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              priority
              className="object-cover object-center select-none pointer-events-none"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 text-[9px] font-black text-amber-800 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-300 px-2 py-0.5 rounded-full uppercase z-10">
                {discountPercent}% OFF Deal
              </span>
            )}
          </div>
          
          {/* Thumbnail List */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-16 w-16 rounded-xl overflow-hidden bg-slate-50 dark:bg-zinc-850 border transition-all relative ${
                    idx === activeImageIdx 
                      ? 'border-brand-500 ring-2 ring-brand-500/10 scale-95' 
                      : 'border-slate-200 dark:border-zinc-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details & Configuration (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-zinc-500 uppercase">
              <span>Category: {product.category}</span>
              <span>•</span>
              <span className="text-brand-600 dark:text-brand-400 font-extrabold flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified: {product.vendorName}
              </span>
            </div>
            
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
              {product.title}
            </h1>

            {/* Ratings summary */}
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating) 
                        ? 'fill-amber-400 text-amber-400' 
                        : 'text-slate-200 dark:text-zinc-700'
                    }`} 
                  />
                ))}
              </div>
              <span className="text-xs font-extrabold text-slate-800 dark:text-zinc-200">{product.rating}</span>
              <span className="text-xs text-slate-400">({product.reviewCount} reviews)</span>
            </div>
          </div>

          {/* Price Block */}
          <div className="flex items-baseline gap-3 border-y border-slate-100 dark:border-zinc-850 py-4">
            <span className="text-2xl font-black text-slate-900 dark:text-white">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && (
              <span className="text-sm text-slate-400 line-through font-medium">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
            <span className="ml-auto text-[10px] bg-slate-100 dark:bg-zinc-850 rounded-lg px-2.5 py-1 text-slate-500 dark:text-zinc-400 font-semibold font-mono">
              Stock level: {product.stock > 10 ? `${product.stock} items` : `ONLY ${product.stock} LEFT`}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-655 dark:text-zinc-405 leading-relaxed">
            {product.description}
          </p>

          {/* CONFIGURATION VARIANTS CHOICE */}
          <div className="space-y-4">
            {/* Colors picker */}
            {product.variants?.colors && product.variants.colors.length > 0 && (
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                  Select Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`text-xs px-3.5 py-1.5 rounded-xl border font-semibold transition-all ${
                        selectedColor === color
                          ? 'border-brand-500 bg-brand-50/20 text-brand-655 dark:border-brand-500 dark:text-brand-400 dark:bg-brand-950/20 font-bold'
                          : 'border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850/50'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes picker */}
            {product.variants?.sizes && product.variants.sizes.length > 0 && (
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                  Select Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`text-xs px-3.5 py-1.5 rounded-xl border font-semibold transition-all ${
                        selectedSize === size
                          ? 'border-brand-500 bg-brand-50/20 text-brand-655 dark:border-brand-500 dark:text-brand-400 dark:bg-brand-950/20 font-bold'
                          : 'border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850/50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Specs picker */}
            {product.variants?.specs && product.variants.specs.length > 0 && (
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                  Select Bundle Option
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.specs.map((spec) => (
                    <button
                      key={spec}
                      onClick={() => setSelectedSpec(spec)}
                      className={`text-xs px-3.5 py-1.5 rounded-xl border font-semibold transition-all ${
                        selectedSpec === spec
                          ? 'border-brand-500 bg-brand-50/20 text-brand-655 dark:border-brand-500 dark:text-brand-400 dark:bg-brand-950/20 font-bold'
                          : 'border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850/50'
                      }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Purchasing controls */}
          <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-zinc-850">
            {/* Quantity Selector */}
            <div className="flex items-center rounded-xl border border-slate-200 dark:border-zinc-800 p-1 select-none">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="h-8 w-8 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-800 flex items-center justify-center text-slate-600 dark:text-zinc-400 text-xs font-bold"
              >
                -
              </button>
              <span className="w-8 text-center text-xs font-mono font-bold text-slate-800 dark:text-zinc-200">
                {quantity}
              </span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="h-8 w-8 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-800 flex items-center justify-center text-slate-600 dark:text-zinc-400 text-xs font-bold"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 bg-brand-600 hover:bg-brand-700 text-white rounded-xl py-3 text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-500/10 active:scale-95"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Shopping Cart</span>
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-3 rounded-xl border backdrop-blur-md transition-all active:scale-95 shrink-0 ${
                isInWishlist
                  ? 'bg-rose-50 border-rose-100 text-rose-500 dark:bg-rose-950/20 dark:border-rose-900/30'
                  : 'bg-white border-slate-200 text-slate-400 hover:text-rose-500 dark:bg-zinc-900 dark:border-zinc-800'
              }`}
            >
              <Heart className={`h-4.5 w-4.5 ${isInWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* AI PRODUCT SUMMARY CARD */}
          <div className="glass-panel border border-brand-500/10 dark:border-brand-500/5 rounded-2xl p-5 relative overflow-hidden space-y-2">
            <div className="absolute top-2 right-2 h-16 w-16 bg-brand-500/10 rounded-full blur-xl pointer-events-none" />
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-brand-650 dark:text-brand-400 uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-brand-500" />
              AI-Generated Buyer Guide
            </div>
            <p className="text-xs text-slate-700 dark:text-zinc-350 leading-relaxed">
              {product.aiSummary}
            </p>
          </div>

        </div>
      </div>

      {/* Accordions: Reviews & FAQs */}
      <div className="space-y-4 pt-8 border-t border-slate-100 dark:border-zinc-850">
        
        {/* Accordion 1: Reviews */}
        <div className="border border-slate-100 dark:border-zinc-800/80 rounded-xl overflow-hidden">
          <button
            onClick={() => setShowReviews(!showReviews)}
            className="w-full bg-slate-50/50 hover:bg-slate-50 dark:bg-zinc-900/40 dark:hover:bg-zinc-900/60 px-6 py-4 flex items-center justify-between font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-zinc-300"
          >
            <span className="flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-slate-405" />
              Customer Reviews ({product.reviews.length})
            </span>
            {showReviews ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          
          {showReviews && (
            <div className="p-6 bg-white dark:bg-zinc-900/20 divide-y divide-slate-100 dark:divide-zinc-850 space-y-4">
              {product.reviews.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-400 dark:text-zinc-500">
                  No reviews submitted for this product yet.
                </div>
              ) : (
                product.reviews.map((rev) => (
                  <div key={rev.id} className="pt-4 first:pt-0 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-800 dark:text-zinc-200">{rev.userName}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-3 w-3 ${
                                i < rev.rating 
                                  ? 'fill-amber-400 text-amber-400' 
                                  : 'text-slate-100 dark:text-zinc-800'
                              }`} 
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-400 font-semibold">{rev.date}</span>
                    </div>

                    <p className="text-xs text-slate-655 dark:text-zinc-400 leading-relaxed">
                      {rev.comment}
                    </p>

                    <div className="flex items-center gap-1.5">
                      <span className={`inline-flex items-center gap-1 text-[9px] font-bold rounded-lg px-2 py-0.5 border ${
                        rev.sentiment === 'positive' ? 'bg-emerald-50 border-emerald-100 text-emerald-700 dark:bg-emerald-950/20 dark:border-emerald-900/30 dark:text-emerald-350' :
                        rev.sentiment === 'negative' ? 'bg-rose-50 border-rose-100 text-rose-700 dark:bg-rose-950/20 dark:border-rose-900/30 dark:text-rose-350' :
                        'bg-slate-105 border-slate-200 text-slate-600 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-400'
                      }`}>
                        Sentiment: {rev.sentiment.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Accordion 2: FAQs */}
        <div className="border border-slate-100 dark:border-zinc-800/80 rounded-xl overflow-hidden">
          <button
            onClick={() => setShowFAQs(!showFAQs)}
            className="w-full bg-slate-50/50 hover:bg-slate-50 dark:bg-zinc-900/40 dark:hover:bg-zinc-900/60 px-6 py-4 flex items-center justify-between font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-zinc-300"
          >
            <span className="flex items-center gap-2">
              <HelpCircle className="h-4.5 w-4.5 text-slate-405" />
              Frequently Asked Questions ({product.faqs.length})
            </span>
            {showFAQs ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          
          {showFAQs && (
            <div className="p-6 bg-white dark:bg-zinc-900/20 divide-y divide-slate-100 dark:divide-zinc-850 space-y-4">
              {product.faqs.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-400 dark:text-zinc-500">
                  No FAQs listed for this product yet.
                </div>
              ) : (
                product.faqs.map((faq, idx) => (
                  <div key={idx} className="pt-4 first:pt-0 space-y-1.5">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200 flex items-start gap-1.5">
                      <span className="text-brand-500 font-extrabold shrink-0">Q:</span>
                      <span>{faq.q}</span>
                    </h4>
                    <p className="text-xs text-slate-655 dark:text-zinc-400 pl-4 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
