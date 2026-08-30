import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ShoppingCart, User, LogOut, Code2 } from 'lucide-react';

const Layout: React.FC = () => {
  const { userInfo, cartItems, setUserInfo } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUserInfo(null);
    navigate('/');
  };

  const cartQty = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-zinc-950 text-zinc-100">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-zinc-950/80 border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <Code2 size={28} className="text-zinc-100" />
              <span className="font-bold text-xl tracking-tight">Neon Forge</span>
            </Link>

            <nav className="flex space-x-6 items-center">
              <Link to="/cart" className="relative flex items-center text-zinc-400 hover:text-white transition-colors">
                <ShoppingCart size={22} />
                {cartQty > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full mono-text shadow-sm shadow-blue-500/50">
                    {cartQty}
                  </span>
                )}
              </Link>
              {userInfo ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-zinc-400 mono-text">[{userInfo.name}]</span>
                  <button onClick={handleLogout} className="flex items-center text-zinc-400 hover:text-red-400 transition-colors" aria-label="Logout">
                    <LogOut size={22} />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="flex items-center text-zinc-400 hover:text-white transition-colors">
                  <User size={22} className="mr-1" />
                  <span className="text-sm font-medium">Login</span>
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 mt-auto bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} Neon Forge. Built for developers.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
