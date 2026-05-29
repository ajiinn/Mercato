'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  ShoppingCart, 
  User, 
  Sun, 
  Moon, 
  Bell, 
  Menu, 
  X, 
  ChevronDown, 
  ShieldCheck, 
  Store,
  Terminal
} from 'lucide-react';

export default function Header({ onOpenCart, onOpenCommand }: { onOpenCart: () => void; onOpenCommand: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  
  const { 
    theme, 
    toggleTheme, 
    userRole, 
    setUserRole, 
    cart, 
    wishlist, 
    notifications, 
    dismissNotification 
  } = useStore();

  const [mounted, setMounted] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 0);
  }, []);

  if (!mounted) return <header className="h-16 border-b border-border-color bg-background" />;

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;
  const unreadNotifCount = notifications.length;

  const roles = [
    { id: 'customer', name: 'Store Customer', icon: User, path: '/' },
    { id: 'vendor', name: 'Store Vendor', icon: Store, path: '/vendor' },
    { id: 'admin', name: 'Platform Admin', icon: ShieldCheck, path: '/admin' }
  ] as const;

  const handleRoleChange = (role: 'customer' | 'vendor' | 'admin', path: string) => {
    setUserRole(role);
    setShowRoleDropdown(false);
    setMobileMenuOpen(false);
    router.push(path);
  };

  const currentRoleInfo = roles.find(r => r.id === userRole) || roles[0];

  return (
    <header className="sticky top-0 z-40 w-full glass-nav transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-between rounded-xl bg-gradient-to-tr from-brand-600 to-brand-500 p-2 text-white shadow-md shadow-brand-500/20">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <span className="bg-gradient-to-r from-brand-600 to-violet-500 bg-clip-text text-xl font-bold tracking-tight text-transparent dark:from-white dark:to-brand-100">
                Mercato
              </span>
              <span className="hidden sm:inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-600 dark:bg-brand-900/30 dark:text-brand-100">
                SaaS
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
              <Link 
                href="/" 
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  pathname === '/' 
                    ? 'text-brand-600 bg-brand-50/50 dark:text-brand-100 dark:bg-brand-900/10' 
                    : 'text-slate-600 hover:text-brand-600 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                Storefront
              </Link>
              <Link 
                href="/products" 
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  pathname?.startsWith('/products') 
                    ? 'text-brand-600 bg-brand-50/50 dark:text-brand-100 dark:bg-brand-900/10' 
                    : 'text-slate-600 hover:text-brand-600 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                Browse Shop
              </Link>
              <Link 
                href="/account" 
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  pathname === '/account' 
                    ? 'text-brand-600 bg-brand-50/50 dark:text-brand-100 dark:bg-brand-900/10' 
                    : 'text-slate-600 hover:text-brand-600 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                My Account
              </Link>
            </nav>
          </div>

          {/* Search Trigger Button */}
          <button 
            onClick={onOpenCommand}
            className="hidden md:flex flex-1 max-w-xs items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-slate-400 text-xs text-left hover:bg-slate-100/50 transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:bg-zinc-850/50 dark:text-zinc-500"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search products or commands...</span>
            <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-0.5 rounded border border-slate-200 bg-white px-1.5 font-mono text-[9px] font-medium text-slate-400 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              Ctrl+K
            </kbd>
          </button>

          {/* Utilities & Role Switcher */}
          <div className="flex items-center gap-2">
            
            {/* Command Trigger (mobile) */}
            <button 
              onClick={onOpenCommand} 
              className="p-2 text-slate-500 hover:text-brand-600 rounded-lg md:hidden dark:text-zinc-400 dark:hover:text-white"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-50 dark:hover:bg-zinc-800/50 dark:text-zinc-400 dark:hover:text-white rounded-lg transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Wishlist */}
            <Link 
              href="/account"
              className="relative p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-50 dark:hover:bg-zinc-800/50 dark:text-zinc-400 dark:hover:text-white rounded-lg transition-colors"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent-rose text-[9px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-50 dark:hover:bg-zinc-800/50 dark:text-zinc-400 dark:hover:text-white rounded-lg transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[9px] font-bold text-white animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Notifications panel */}
            <div className="relative">
              <button
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className={`p-2 rounded-lg transition-colors hover:bg-slate-50 dark:hover:bg-zinc-800/50 ${
                  showNotifDropdown ? 'text-brand-600 bg-slate-50 dark:text-brand-400' : 'text-slate-500 dark:text-zinc-400'
                }`}
              >
                <Bell className="h-5 w-5" />
                {unreadNotifCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-2 w-2 rounded-full bg-amber-500 ring-2 ring-white dark:ring-zinc-950" />
                )}
              </button>

              {showNotifDropdown && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-100 bg-white p-2 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 z-50">
                  <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2 pb-2 dark:border-zinc-800">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                      <Terminal className="h-3.5 w-3.5 text-brand-500" />
                      App Notification Logs
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono">
                      {unreadNotifCount} total
                    </span>
                  </div>
                  <div className="max-h-60 overflow-y-auto pt-1 no-scrollbar">
                    {notifications.length === 0 ? (
                      <div className="px-3 py-4 text-center text-xs text-slate-400 dark:text-zinc-500">
                        No recent event logs.
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div key={n.id} className="group relative flex items-start gap-2 rounded-lg p-2 hover:bg-slate-50 dark:hover:bg-zinc-800/30">
                          <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                            n.type === 'success' ? 'bg-emerald-500' :
                            n.type === 'warning' ? 'bg-amber-500' :
                            n.type === 'error' ? 'bg-rose-500' : 'bg-brand-500'
                          }`} />
                          <div className="flex-1 text-[11px] text-slate-700 dark:text-zinc-300 leading-tight">
                            {n.message}
                            <span className="block mt-0.5 text-[9px] text-slate-400 dark:text-zinc-500 font-mono">{n.timestamp}</span>
                          </div>
                          <button 
                            onClick={() => dismissNotification(n.id)}
                            className="text-slate-300 hover:text-slate-500 dark:text-zinc-600 dark:hover:text-zinc-400 shrink-0"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="h-6 w-px bg-slate-200 dark:bg-zinc-800 mx-1 hidden sm:block" />

            {/* SaaS Role Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/50 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-white hover:border-slate-300 transition-colors dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <currentRoleInfo.icon className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                <span className="max-w-[90px] truncate">{currentRoleInfo.name}</span>
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </button>

              {showRoleDropdown && (
                <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-100 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 z-50 animate-fade-in-up">
                  <div className="px-2.5 py-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase dark:text-zinc-500">
                    Switch Active Persona
                  </div>
                  {roles.map((role) => {
                    const Icon = role.icon;
                    return (
                      <button
                        key={role.id}
                        onClick={() => handleRoleChange(role.id, role.path)}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                          userRole === role.id 
                            ? 'text-brand-600 bg-brand-50/60 dark:text-white dark:bg-brand-900/20' 
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{role.name}</span>
                        {userRole === role.id && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-600 dark:bg-brand-400" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-50 dark:hover:bg-zinc-800/50 dark:text-zinc-400 dark:hover:text-white rounded-lg md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/50 bg-white/95 backdrop-blur-md px-4 py-3 dark:border-zinc-800/50 dark:bg-zinc-950/95 space-y-3">
          <div className="flex flex-col gap-1.5">
            <Link 
              href="/" 
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                pathname === '/' ? 'text-brand-600 bg-brand-50/50 dark:text-white dark:bg-brand-900/10' : 'text-slate-700 dark:text-zinc-300'
              }`}
            >
              Storefront
            </Link>
            <Link 
              href="/products" 
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                pathname?.startsWith('/products') ? 'text-brand-600 bg-brand-50/50 dark:text-white dark:bg-brand-900/10' : 'text-slate-700 dark:text-zinc-300'
              }`}
            >
              Browse Shop
            </Link>
            <Link 
              href="/account" 
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                pathname === '/account' ? 'text-brand-600 bg-brand-50/50 dark:text-white dark:bg-brand-900/10' : 'text-slate-700 dark:text-zinc-300'
              }`}
            >
              My Account
            </Link>
          </div>
          
          <div className="border-t border-slate-100 dark:border-zinc-800 pt-3">
            <div className="px-3 pb-2 text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase">
              Role / Dashboard View
            </div>
            <div className="grid grid-cols-3 gap-2 px-1">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <button
                    key={role.id}
                    onClick={() => handleRoleChange(role.id, role.path)}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all ${
                      userRole === role.id 
                        ? 'border-brand-500 text-brand-600 bg-brand-50/30 dark:border-brand-500 dark:text-brand-400 dark:bg-brand-950/20' 
                        : 'border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400'
                    }`}
                  >
                    <Icon className="h-4 w-4 mb-1" />
                    <span className="text-[9px] font-semibold leading-tight">{role.name.split(' ')[1]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
