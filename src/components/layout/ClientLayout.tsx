'use client';

import React, { useState, useEffect } from 'react';
import Header from './Header';
import CartDrawer from '../shop/CartDrawer';
import CommandPalette from '../shop/CommandPalette';
import { useStore } from '@/store/useStore';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const { theme, setTheme, notifications, dismissNotification } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('mercato-theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
    setTimeout(() => {
      setMounted(true);
    }, 0);
  }, [setTheme]);

  useEffect(() => {
    if (mounted) {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [theme, mounted]);

  // Listen to keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
        <header className="h-16 border-b border-slate-200/50 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-950/50" />
        <main className="flex-1 flex flex-col">{children}</main>
      </div>
    );
  }

  // Filter out recent notifications to show as temporary toasts (e.g. notifications added in the last 4 seconds)
  // To keep it simple, we can show the 3 most recent notifications as toasts on the screen
  const activeToasts = notifications.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      {/* Global Header */}
      <Header 
        onOpenCart={() => setCartOpen(true)} 
        onOpenCommand={() => setCommandOpen(true)} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer onClose={() => setCartOpen(false)} />
        )}
      </AnimatePresence>

      {/* Command Palette */}
      <AnimatePresence>
        {commandOpen && (
          <CommandPalette isOpen={commandOpen} onClose={() => setCommandOpen(false)} />
        )}
      </AnimatePresence>

      {/* Toast Notification Container */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {activeToasts.map((toast) => {
            const Icon = 
              toast.type === 'success' ? CheckCircle2 :
              toast.type === 'warning' ? AlertTriangle :
              toast.type === 'error' ? XCircle : Info;
            
            const colorClass = 
              toast.type === 'success' ? 'border-emerald-500/20 bg-emerald-50/90 text-emerald-800 dark:bg-emerald-950/90 dark:text-emerald-200' :
              toast.type === 'warning' ? 'border-amber-500/20 bg-amber-50/90 text-amber-800 dark:bg-amber-950/90 dark:text-amber-200' :
              toast.type === 'error' ? 'border-rose-500/20 bg-rose-50/90 text-rose-800 dark:bg-rose-950/90 dark:text-rose-200' :
              'border-brand-500/20 bg-brand-50/90 text-brand-800 dark:bg-brand-950/90 dark:text-brand-200';

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 50, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-4 shadow-lg backdrop-blur-md ${colorClass}`}
              >
                <Icon className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="flex-1 text-xs font-medium leading-relaxed">
                  {toast.message}
                </div>
                <button 
                  onClick={() => dismissNotification(toast.id)}
                  className="shrink-0 p-0.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-current opacity-70 hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
