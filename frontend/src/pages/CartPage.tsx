import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatPrice } from '../utils/price';

const CartPage: React.FC = () => {
  const cartItems = useStore((state) => state.cartItems);
  const userInfo = useStore((state) => state.userInfo);
  const setCartQuantity = useStore((state) => state.setCartQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const navigate = useNavigate();

  const itemCount = cartItems.reduce((total, item) => total + item.qty, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.qty, 0);

  const checkoutHandler = () => {
    navigate(userInfo ? '/checkout' : '/login?redirect=/checkout');
  };

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mb-9 flex items-end justify-between gap-5 border-b border-stone-200 pb-6 sm:mb-12">
        <div>
          <p className="section-kicker mb-3">Your selection / Koda</p>
          <h1 className="font-serif text-4xl tracking-tight text-stone-900 sm:text-5xl">Shopping bag</h1>
          <p className="mt-3 text-xs text-stone-500 sm:text-sm">Review your pieces before you continue.</p>
        </div>
        <span className="pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-400">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {cartItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex min-h-[360px] flex-col items-center justify-center py-16 text-center"
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#eeede7]">
            <ShoppingBag className="h-7 w-7 text-stone-400" strokeWidth={1.25} />
          </div>
          <p className="section-kicker mb-3">Nothing here just yet</p>
          <h2 className="font-serif text-3xl text-stone-900 sm:text-4xl">Your bag is empty.</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-stone-500">Take a look through the collection and find a piece to make your own.</p>
          <Link to="/shop" className="btn-primary mt-8">Explore the collection <ArrowRight size={15} /></Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-14">
          <div className="min-w-0">
            <AnimatePresence initial={false}>
              {cartItems.map((item) => (
                <motion.article
                  key={item.cartId}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -18, height: 0, marginBottom: 0, paddingBottom: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="flex gap-4 border-b border-stone-200 py-5 first:pt-0 sm:gap-7 sm:py-7"
                >
                  <div className="koda-image h-36 w-28 shrink-0 overflow-hidden sm:h-48 sm:w-36">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[10px] uppercase tracking-wider text-stone-400">Koda</div>
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="text-sm font-medium leading-6 text-stone-900 sm:text-base">{item.name}</h2>
                        {item.size && <p className="mt-1 text-xs text-stone-500">Size: {item.size}</p>}
                        <p className="mt-2 text-[10px] uppercase tracking-[0.13em] text-stone-400">Koda essentials</p>
                      </div>
                      <p className="whitespace-nowrap text-sm font-medium tabular-nums text-stone-900">{formatPrice(item.price * item.qty)}</p>
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                      <div className="inline-flex items-center border border-stone-300">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => setCartQuantity(item.cartId, item.qty - 1)}
                          className="p-2.5 text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-950"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="min-w-8 text-center text-xs tabular-nums text-stone-800">{item.qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => setCartQuantity(item.cartId, item.qty + 1)}
                          className="p-2.5 text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-950"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name} from bag`}
                        onClick={() => removeFromCart(item.cartId)}
                        className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-400 transition-colors hover:text-rose-700"
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>

            <Link to="/shop" className="mt-7 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-500 transition-colors hover:text-stone-950">
              <ArrowRight size={13} className="rotate-180" /> Continue shopping
            </Link>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-fit border border-stone-200 bg-[#efeee8] p-6 sm:p-8 lg:sticky lg:top-32"
          >
            <p className="section-kicker mb-3">A quick overview</p>
            <h2 className="font-serif text-2xl text-stone-900">Order summary</h2>
            <div className="mt-7 flex justify-between text-sm text-stone-500">
              <span>Subtotal ({itemCount} items)</span>
              <span className="font-medium tabular-nums text-stone-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="my-6 border-t border-stone-300" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-stone-900">Estimated total</span>
              <span className="text-xl font-medium tabular-nums text-stone-900">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-3 text-[11px] leading-5 text-stone-500">Shipping and estimated tax are calculated at checkout.</p>
            <button type="button" onClick={checkoutHandler} className="btn-primary mt-7 w-full">
              Continue to checkout <ArrowRight size={15} />
            </button>
            <div className="mt-5 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.12em] text-stone-400">
              <ShoppingBag size={12} /> Secure demo checkout
            </div>
          </motion.aside>
        </div>
      )}
    </section>
  );
};

export default CartPage;
