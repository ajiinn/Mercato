'use client';

import React, { useState, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams, useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { MOCK_CATEGORIES } from '@/data/mockData';
import { 
  Search, 
  SlidersHorizontal, 
  Star, 
  Heart, 
  Grid3X3,
  X
} from 'lucide-react';
import Link from 'next/link';

// Component rendering inside Suspense because it uses search params
function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { products, addToCart, toggleWishlist, wishlist } = useStore();

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [sortBy, setSortBy] = useState('default');
  const [onlyDeals, setOnlyDeals] = useState(false);

  // Read category filter from URL parameter directly
  const selectedCategory = searchParams.get('category') || 'all';

  // Compute filtered & sorted products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesPrice = product.price <= maxPrice;
    const matchesDeals = !onlyDeals || product.isFlashSale || (product.originalPrice ? product.originalPrice > product.price : false);

    return matchesSearch && matchesCategory && matchesPrice && matchesDeals;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
    return 0; // Default
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setMaxPrice(10000);
    setSortBy('default');
    setOnlyDeals(false);
    router.replace('/products');
  };

  const isInWishlist = (id: string) => wishlist.includes(id);

  return (
    <div className="flex-1 flex flex-col md:flex-row gap-8 pb-12 animate-fade-in-up">
      {/* 1. Left Sidebar Filters (Desktop) */}
      <aside className="w-full md:w-64 shrink-0 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-4">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-550 flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-brand-600 dark:text-brand-400" />
            Filters Directory
          </h2>
          {(searchQuery || selectedCategory !== 'all' || maxPrice < 10000 || onlyDeals) && (
            <button 
              onClick={handleResetFilters}
              className="text-[10px] text-rose-500 hover:underline font-bold flex items-center gap-1"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Search */}
        <div className="space-y-2">
          <label className="block text-[10px] font-bold text-slate-500 uppercase">Search Keywords</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="e.g. halwa, saree..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white"
            />
          </div>
        </div>

        {/* Categories list */}
        <div className="space-y-2">
          <label className="block text-[10px] font-bold text-slate-500 uppercase">Categories</label>
          <div className="flex flex-col gap-1 text-xs">
            <button
              onClick={() => { router.replace('/products'); }}
              className={`text-left px-3 py-2 rounded-lg transition-colors font-medium ${
                selectedCategory === 'all'
                  ? 'bg-brand-50/60 text-brand-700 dark:bg-brand-900/10 dark:text-white'
                  : 'text-slate-655 hover:bg-slate-50 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800/30 dark:hover:text-white'
              }`}
            >
              All Categories
            </button>
            {MOCK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { router.replace(`/products?category=${cat.id}`); }}
                className={`text-left px-3 py-2 rounded-lg transition-colors font-medium flex items-center justify-between ${
                  selectedCategory === cat.id
                    ? 'bg-brand-50/60 text-brand-700 dark:bg-brand-900/10 dark:text-white'
                    : 'text-slate-655 hover:bg-slate-50 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800/30 dark:hover:text-white'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-[9px] text-slate-400 font-mono font-bold bg-slate-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded-full">
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Price Slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
            <span>Max Price Limit</span>
            <span className="font-mono text-slate-800 dark:text-zinc-200 font-extrabold">₹{maxPrice.toLocaleString('en-IN')}</span>
          </div>
          <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600 dark:bg-zinc-800"
          />
          <div className="flex justify-between text-[9px] text-slate-400 font-bold font-mono">
            <span>₹100</span>
            <span>₹10,000</span>
          </div>
        </div>

        {/* Extra Filters */}
        <div className="space-y-2">
          <label className="block text-[10px] font-bold text-slate-500 uppercase">Special Deals</label>
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyDeals}
              onChange={(e) => setOnlyDeals(e.target.checked)}
              className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 h-4 w-4 dark:border-zinc-800 dark:bg-zinc-900"
            />
            <span>On Flash Sale / Disocunted</span>
          </label>
        </div>
      </aside>

      {/* 2. Products Grid Panel */}
      <div className="flex-1 space-y-6">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <Grid3X3 className="h-4 w-4 text-slate-400" />
            <span className="text-xs text-slate-500 font-semibold font-sans">
              Found <strong className="text-slate-900 dark:text-white font-extrabold">{sortedProducts.length}</strong> items in inventory
            </span>
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2 text-xs w-full sm:w-auto">
            <span className="text-slate-400 font-semibold shrink-0">Sort By</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white w-full sm:w-44"
            >
              <option value="default">Default Catalog</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Average Rating</option>
              <option value="reviews">Total Reviews Count</option>
            </select>
          </div>
        </div>

        {/* Applied Filters Tags */}
        <div className="flex flex-wrap gap-2">
          {selectedCategory !== 'all' && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-brand-50 text-brand-700 border border-brand-100 rounded-lg px-2.5 py-1 dark:bg-brand-950/20 dark:text-brand-350 dark:border-brand-900/35">
              Category: {selectedCategory.toUpperCase()}
              <button onClick={() => { router.replace('/products'); }}>
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {maxPrice < 10000 && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-brand-50 text-brand-700 border border-brand-100 rounded-lg px-2.5 py-1 dark:bg-brand-950/20 dark:text-brand-350 dark:border-brand-900/35">
              Price: &le;₹{maxPrice.toLocaleString('en-IN')}
              <button onClick={() => setMaxPrice(10000)}>
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {onlyDeals && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-brand-50 text-brand-700 border border-brand-100 rounded-lg px-2.5 py-1 dark:bg-brand-950/20 dark:text-brand-350 dark:border-brand-900/35">
              Only Discounted Deals
              <button onClick={() => setOnlyDeals(false)}>
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>

        {/* Empty state */}
        {sortedProducts.length === 0 ? (
          <div className="py-24 text-center border border-dashed border-slate-200 dark:border-zinc-800 rounded-2xl">
            <SlidersHorizontal className="h-8 w-8 stroke-1 text-slate-300 dark:text-zinc-700 mx-auto mb-4 animate-bounce" />
            <h3 className="text-sm font-semibold text-slate-800 dark:text-zinc-200">No products match current filters</h3>
            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Try relaxing your price boundary or search keywords.</p>
            <button 
              onClick={handleResetFilters}
              className="mt-6 px-4 py-2 bg-slate-900 text-white dark:bg-zinc-850 dark:hover:bg-zinc-800 text-xs font-semibold rounded-lg hover:bg-slate-800"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => (
              <div 
                key={product.id}
                className="group bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
              >
                {/* Image panel */}
                <div className="aspect-square w-full overflow-hidden bg-slate-50 dark:bg-zinc-850 relative">
                  <Image 
                    src={product.images[0]} 
                    alt={product.title} 
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                  />
                  
                  {/* Wishlist Trigger */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`absolute top-3 right-3 p-2 rounded-xl border backdrop-blur-md shadow-sm transition-all active:scale-90 z-10 ${
                      isInWishlist(product.id)
                        ? 'bg-rose-50 border-rose-100 text-rose-550 dark:bg-rose-950/20 dark:border-rose-900/30'
                        : 'bg-white/80 border-slate-100 text-slate-450 hover:text-rose-500 dark:bg-zinc-900/80 dark:border-zinc-800'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                  </button>
 
                  <div className="absolute bottom-3 left-3 bg-slate-900/75 dark:bg-zinc-900/80 text-white rounded-lg px-2.5 py-1 text-[9px] font-bold tracking-wide uppercase backdrop-blur-md select-none border border-white/5 z-10">
                    {product.vendorName.split(' ')[0]}
                  </div>
                </div>

                {/* Content */}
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
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
