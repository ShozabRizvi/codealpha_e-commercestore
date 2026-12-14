import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { ShoppingBagIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import KodaLogo from './KodaLogo';
import { useStore } from '../store/useStore';

const Layout: React.FC = () => {
  const cartItems = useStore((state) => state.cartItems);
  const userInfo = useStore((state) => state.userInfo);
  const cartCount = cartItems.reduce((total, item) => total + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-[72px] flex items-center justify-between gap-5">
          <Link to="/" aria-label="Koda home" className="shrink-0">
            <KodaLogo className="h-8 md:h-9 text-slate-900 w-auto" />
          </Link>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-9">
            <Link to="/shop" className="nav-link">Shop</Link>
            <Link to="/collections" className="nav-link">Collections</Link>
            <Link to="/about" className="nav-link">About</Link>
          </nav>

          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              to={userInfo ? '/account' : '/login'}
              aria-label={userInfo ? 'Your account' : 'Sign in'}
              className="text-slate-500 hover:text-slate-900 transition-colors"
            >
              <UserCircleIcon className="w-6 h-6" />
            </Link>
            <Link
              to="/cart"
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ShoppingBagIcon className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        <nav aria-label="Mobile navigation" className="md:hidden flex justify-center gap-8 pb-3 text-xs">
          <Link to="/shop" className="nav-link">Shop</Link>
          <Link to="/collections" className="nav-link">Collections</Link>
          <Link to="/about" className="nav-link">About</Link>
        </nav>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-slate-50 border-t border-slate-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
          <Link to="/" aria-label="Koda home">
            <KodaLogo className="h-9 text-slate-500 w-auto" />
          </Link>
          <div className="text-slate-400 text-xs text-center sm:text-right">
            <p>Thoughtful essentials. Made for everyday wear.</p>
            <p className="mt-2">© {new Date().getFullYear()} Koda Store. Demo project.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
