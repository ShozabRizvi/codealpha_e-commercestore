import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { MagnifyingGlassIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import KodaLogo from './KodaLogo';
import Cart from './Cart';
import { useStore } from '../store/useStore';

const Layout: React.FC = () => {
  const { cartItems, setIsCartOpen } = useStore();
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Cart />
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center block">
            <KodaLogo className="h-8 md:h-10 text-slate-900 w-auto" />
          </Link>
          
          <nav className="hidden md:flex space-x-12">
            <Link to="/shop" className="nav-link">Shop</Link>
            <Link to="/collections" className="nav-link">Collections</Link>
            <Link to="/about" className="nav-link">About</Link>
          </nav>

          <div className="flex items-center space-x-6">
            <button className="text-slate-500 hover:text-slate-900 transition-colors">
              <MagnifyingGlassIcon className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <ShoppingBagIcon className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-slate-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-slate-50 border-t border-slate-100 py-16 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <KodaLogo className="h-10 text-slate-400 mb-8 md:mb-0 w-auto" />
          <div className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Koda Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
