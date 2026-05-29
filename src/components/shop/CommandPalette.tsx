'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { motion } from 'framer-motion';
import { 
  Search, 
  Terminal, 
  User, 
  Store, 
  ShieldCheck, 
  Trash2, 
  Tag, 
  Moon, 
  Sun, 
  Compass, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

import { useMemo } from 'react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { 
    products, 
    setUserRole, 
    toggleTheme, 
    theme, 
    clearCart, 
    applyCoupon, 
    addNotification 
  } = useStore();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
        setQuery('');
        setSelectedIndex(0);
      }, 0);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Static list of commands memoized to avoid re-creation
  const commands = useMemo<PaletteItem[]>(() => [
    {
      id: 'goto-store',
      title: 'Go to Storefront',
      category: 'Navigation',
      icon: Compass,
      action: () => { router.push('/'); onClose(); }
    },
    {
      id: 'goto-shop',
      title: 'Browse Product Catalog',
      category: 'Navigation',
      icon: Search,
      action: () => { router.push('/products'); onClose(); }
    },
    {
      id: 'goto-account',
      title: 'View My Account',
      category: 'Navigation',
      icon: User,
      action: () => { router.push('/account'); onClose(); }
    },
    {
      id: 'role-customer',
      title: 'Switch to Customer Persona',
      category: 'Persona Switcher',
      icon: User,
      action: () => { setUserRole('customer'); router.push('/'); onClose(); }
    },
    {
      id: 'role-vendor',
      title: 'Switch to Vendor Persona',
      category: 'Persona Switcher',
      icon: Store,
      action: () => { setUserRole('vendor'); router.push('/vendor'); onClose(); }
    },
    {
      id: 'role-admin',
      title: 'Switch to Admin Persona',
      category: 'Persona Switcher',
      icon: ShieldCheck,
      action: () => { setUserRole('admin'); router.push('/admin'); onClose(); }
    },
    {
      id: 'theme-toggle',
      title: `Toggle Theme (Current: ${theme.toUpperCase()})`,
      category: 'Preferences',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => { toggleTheme(); }
    },
    {
      id: 'coupon-m10',
      title: 'Apply 10% Discount Coupon (MERCATO10)',
      category: 'Cart actions',
      icon: Tag,
      action: () => { applyCoupon('MERCATO10'); onClose(); }
    },
    {
      id: 'coupon-sv15',
      title: 'Apply 15% Vendor Coupon (SUPERVENDOR)',
      category: 'Cart actions',
      icon: Tag,
      action: () => { applyCoupon('SUPERVENDOR'); onClose(); }
    },
    {
      id: 'clear-cart',
      title: 'Clear Shopping Cart',
      category: 'Cart actions',
      icon: Trash2,
      action: () => { clearCart(); addNotification('Cart cleared.', 'info'); onClose(); }
    }
  ], [router, onClose, setUserRole, theme, toggleTheme, applyCoupon, clearCart, addNotification]);

  // Memoized search and commands mapping
  const combinedItems = useMemo<PaletteItem[]>(() => {
    const filteredProducts = query.trim() === '' 
      ? [] 
      : products.filter(p => 
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
        ).slice(0, 4);

    const filteredCommands = query.trim() === ''
      ? commands
      : commands.filter(c => 
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.category.toLowerCase().includes(query.toLowerCase())
        );

    return [
      ...filteredProducts.map(p => ({
        id: `prod-${p.id}`,
        title: p.title,
        subtitle: `Product in ${p.category.toUpperCase()} - ₹${p.price}`,
        category: 'Products Found',
        icon: Sparkles,
        action: () => { router.push(`/products/${p.id}`); onClose(); }
      })),
      ...filteredCommands
    ];
  }, [query, products, commands, router, onClose]);

  // Compute active safe index during render (eliminates effect-based syncing)
  const activeSelectedIndex = Math.min(selectedIndex, Math.max(0, combinedItems.length - 1));

  // Key navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const maxIndex = combinedItems.length - 1;
    if (maxIndex < 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const activeItem = combinedItems[activeSelectedIndex];
      if (activeItem) {
        activeItem.action();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm"
      />

      {/* Main Palette */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -8 }}
        transition={{ duration: 0.15 }}
        className="relative w-full max-w-xl rounded-2xl border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden z-10"
      >
        <div 
          onKeyDown={handleKeyDown}
          className="flex flex-col"
        >
          {/* Input field */}
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-zinc-800 px-4 py-3.5">
            <Search className="h-5 w-5 text-slate-400 dark:text-zinc-500 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search products or run command shortcuts..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 outline-none border-none font-medium"
            />
            <kbd className="hidden sm:inline-flex select-none items-center gap-0.5 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[9px] text-slate-405 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-500 shadow-sm">
              ESC
            </kbd>
          </div>

          {/* Items List */}
          <div className="max-h-[360px] overflow-y-auto p-2 space-y-1.5 no-scrollbar">
            {combinedItems.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400 dark:text-zinc-500 flex flex-col items-center justify-center gap-2">
                <Terminal className="h-6 w-6 stroke-1 text-slate-300 dark:text-zinc-700 animate-pulse" />
                <span>No results matching &ldquo;{query}&rdquo;</span>
              </div>
            ) : (
              Object.entries(
                combinedItems.reduce((acc, item) => {
                  if (!acc[item.category]) acc[item.category] = [];
                  acc[item.category].push(item);
                  return acc;
                }, {} as Record<string, PaletteItem[]>)
              ).map(([category, items]) => (
                <div key={category} className="space-y-1">
                  <div className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-slate-400 dark:text-zinc-500 uppercase">
                    {category}
                  </div>
                  {items.map((item) => {
                    const Icon = item.icon;
                    const index = combinedItems.findIndex(i => i.id === item.id);
                    const isSelected = index === activeSelectedIndex;

                    return (
                      <button
                        key={item.id}
                        onClick={item.action}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-150 border border-transparent ${
                          isSelected 
                            ? 'bg-brand-50 border-brand-100/50 text-brand-700 dark:bg-brand-950/20 dark:border-brand-900/30 dark:text-white shadow-sm' 
                            : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-850/50'
                        }`}
                      >
                        <div className={`p-1.5 rounded-lg shrink-0 ${
                          isSelected 
                            ? 'bg-white text-brand-600 dark:bg-brand-900 dark:text-brand-300' 
                            : 'bg-slate-100 text-slate-500 dark:bg-zinc-800 dark:text-zinc-400'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold leading-none truncate">
                            {item.title}
                          </div>
                          {item.subtitle && (
                            <span className="block mt-1 text-[10px] text-slate-400 dark:text-zinc-500 font-medium">
                              {item.subtitle}
                            </span>
                          )}
                        </div>
                        {isSelected && (
                          <ArrowRight className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400 animate-pulse shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          {/* Palette Footer */}
          <div className="flex items-center gap-4 border-t border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/30 px-4 py-2.5 text-[10px] text-slate-400 dark:text-zinc-500 font-medium font-sans">
            <span>Use <kbd className="font-mono bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 px-1 rounded shadow-sm">↑</kbd> <kbd className="font-mono bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 px-1 rounded shadow-sm">↓</kbd> to navigate</span>
            <span><kbd className="font-mono bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 px-1 rounded shadow-sm">Enter</kbd> to select</span>
            <span className="ml-auto flex items-center gap-1"><Terminal className="h-3 w-3" /> command mode</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
