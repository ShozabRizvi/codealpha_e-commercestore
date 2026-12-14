import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NavLink, Link, Outlet } from 'react-router-dom';
import { ArrowRight, ShoppingBag, UserRound, X } from 'lucide-react';
import KodaLogo from './KodaLogo';
import { useStore } from '../store/useStore';
import { formatPrice } from '../utils/price';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `nav-link ${isActive ? 'text-stone-950' : ''}`;

const Layout: React.FC = () => {
  const cartItems = useStore((state) => state.cartItems);
  const userInfo = useStore((state) => state.userInfo);
  const isCartOpen = useStore((state) => state.isCartOpen);
  const setIsCartOpen = useStore((state) => state.setIsCartOpen);

  const cartCount = cartItems.reduce((total, item) => total + item.qty, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.qty, 0);

  const closeCart = () => setIsCartOpen(false);

  return (
    <div className="min-h-screen bg-[#f8f7f3] text-[#20211f]">
      <div className="bg-[#242522] px-4 py-2 text-center text-[9px] font-medium uppercase tracking-[0.22em] text-stone-200 sm:text-[10px]">
        Koda Store <span className="mx-2 text-stone-500">/</span> A considered edit of everyday essentials
      </div>

      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#f8f7f3]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
          <Link to="/" aria-label="Koda home" className="shrink-0">
            <KodaLogo className="h-8 w-auto text-stone-900 md:h-9" />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
            <NavLink to="/shop" className={navClass}>Shop</NavLink>
            <NavLink to="/collections" className={navClass}>Collections</NavLink>
            <NavLink to="/about" className={navClass}>Our story</NavLink>
          </nav>

          <div className="flex items-center gap-5 sm:gap-7">
            <Link
              to={userInfo ? '/account' : '/login'}
              aria-label={userInfo ? 'Your account' : 'Sign in'}
              className="text-stone-600 transition-colors hover:text-stone-950"
            >
              <UserRound className="h-[19px] w-[19px] stroke-[1.5]" />
            </Link>
            <button
              type="button"
              aria-label={`Open shopping bag, ${cartCount} items`}
              onClick={() => setIsCartOpen(true)}
              className="relative text-stone-600 transition-colors hover:text-stone-950"
            >
              <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
              <AnimatePresence mode="popLayout" initial={false}>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.55, opacity: 0, y: 3 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.55, opacity: 0, y: -3 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                    className="absolute -right-2.5 -top-2.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#242522] px-1 text-[9px] font-semibold text-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <nav aria-label="Mobile navigation" className="flex justify-center gap-8 border-t border-stone-200/70 px-4 py-3 md:hidden">
          <NavLink to="/shop" className={navClass}>Shop</NavLink>
          <NavLink to="/collections" className={navClass}>Collections</NavLink>
          <NavLink to="/about" className={navClass}>Our story</NavLink>
        </nav>
      </header>

      <main className="min-h-[55vh]">
        <Outlet />
      </main>

      <footer className="mt-20 border-t border-stone-200 bg-[#efeee8]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-12">
          <div>
            <Link to="/" aria-label="Koda home" className="inline-block">
              <KodaLogo className="h-9 w-auto text-stone-700" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-stone-500">
              Everyday pieces, selected with intention. A minimal fashion storefront built around timeless essentials.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-500">
            <Link to="/shop" className="transition-colors hover:text-stone-950">Shop all</Link>
            <Link to="/collections" className="transition-colors hover:text-stone-950">Collections</Link>
            <Link to="/about" className="transition-colors hover:text-stone-950">About Koda</Link>
            <Link to="/account" className="transition-colors hover:text-stone-950">Account</Link>
          </div>
        </div>
        <div className="border-t border-stone-200/80">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-4 text-[10px] tracking-wide text-stone-400 sm:px-8 md:flex-row md:justify-between lg:px-12">
            <span>© {new Date().getFullYear()} Koda Store. Student-built demo project.</span>
            <span>Thoughtful essentials. Made for everyday wear.</span>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close shopping bag"
              onClick={closeCart}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 cursor-default bg-stone-950/35 backdrop-blur-[2px]"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Shopping bag"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 330, damping: 34 }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col bg-[#f8f7f3] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-stone-200 px-6 py-5 sm:px-8">
                <div>
                  <p className="section-kicker">Your selection</p>
                  <h2 className="mt-1 text-xl font-medium tracking-tight">Shopping bag <span className="text-sm text-stone-400">({cartCount})</span></h2>
                </div>
                <button type="button" onClick={closeCart} aria-label="Close shopping bag" className="rounded-full p-2 text-stone-500 transition-colors hover:bg-stone-200 hover:text-stone-950">
                  <X size={19} strokeWidth={1.6} />
                </button>
              </div>

              {cartItems.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                  <ShoppingBag className="mb-5 h-9 w-9 text-stone-300" strokeWidth={1.2} />
                  <h3 className="text-lg font-medium">Your bag is waiting.</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-stone-500">Explore the collection and add a piece that feels like you.</p>
                  <Link to="/shop" onClick={closeCart} className="btn-primary mt-7">Explore the store <ArrowRight size={14} /></Link>
                </div>
              ) : (
                <>
                  <div className="drawer-scroll flex-1 space-y-5 overflow-y-auto px-6 py-6 sm:px-8">
                    {cartItems.map((item) => (
                      <div key={item.cartId} className="flex gap-4">
                        <div className="koda-image h-28 w-[88px] shrink-0 overflow-hidden">
                          {item.imageUrl ? <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" /> : null}
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col py-1">
                          <p className="text-sm font-medium text-stone-900">{item.name}</p>
                          {item.size && <p className="mt-1 text-xs text-stone-500">Size: {item.size}</p>}
                          <p className="mt-auto text-xs text-stone-500">Qty {item.qty}</p>
                          <p className="mt-1 text-sm font-medium">{formatPrice(item.price * item.qty)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-stone-200 bg-white/60 px-6 py-6 sm:px-8">
                    <div className="mb-2 flex justify-between text-sm text-stone-500">
                      <span>Subtotal</span><span className="font-medium text-stone-900">{formatPrice(subtotal)}</span>
                    </div>
                    <p className="mb-5 text-[11px] leading-5 text-stone-400">Shipping and any applicable tax are shown at checkout.</p>
                    <Link to="/cart" onClick={closeCart} className="btn-primary w-full">View shopping bag <ArrowRight size={15} /></Link>
                    <button type="button" onClick={closeCart} className="mt-4 w-full text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-500 transition-colors hover:text-stone-950">
                      Continue browsing
                    </button>
                  </div>
                </>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Layout;
