import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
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
    <section className="max-w-7xl mx-auto px-5 sm:px-6 py-14 lg:py-20">
      <div className="flex items-end justify-between border-b border-slate-200 pb-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400 mb-3">Your selection</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">Shopping bag</h1>
        </div>
        <span className="text-sm text-slate-500">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
      </div>

      {cartItems.length === 0 ? (
        <div className="py-20 text-center">
          <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-5" strokeWidth={1.3} />
          <h2 className="text-xl font-medium text-slate-900 mb-2">Your bag is empty</h2>
          <p className="text-slate-500 mb-8">Explore the collection and find something you love.</p>
          <Link to="/shop" className="btn-primary inline-flex items-center gap-3">
            Explore the collection <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12">
          <div className="space-y-6">
            {cartItems.map((item) => (
              <article key={item.cartId} className="flex gap-5 sm:gap-7 border-b border-slate-100 pb-6">
                <div className="w-28 sm:w-36 aspect-[4/5] bg-slate-100 overflow-hidden shrink-0">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">No image</div>
                  )}
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <h2 className="font-medium text-slate-900">{item.name}</h2>
                      {item.size && <p className="text-sm text-slate-500 mt-1">Size: {item.size}</p>}
                    </div>
                    <p className="font-medium text-slate-900 whitespace-nowrap">{formatPrice(item.price * item.qty)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <div className="inline-flex items-center border border-slate-200">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => setCartQuantity(item.cartId, item.qty - 1)}
                        className="p-2 text-slate-600 hover:bg-slate-50"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="min-w-8 text-center text-sm">{item.qty}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => setCartQuantity(item.cartId, item.qty + 1)}
                        className="p-2 text-slate-600 hover:bg-slate-50"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartId)}
                      className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit bg-slate-50 p-7 sm:p-8">
            <h2 className="text-lg font-semibold text-slate-900 mb-7">Order summary</h2>
            <div className="flex justify-between text-sm text-slate-500 mb-4">
              <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-7">Shipping and estimated tax are calculated at checkout.</p>
            <div className="border-t border-slate-200 pt-5 flex justify-between items-center mb-7">
              <span className="font-semibold text-slate-900">Subtotal</span>
              <span className="text-xl font-semibold text-slate-900">{formatPrice(subtotal)}</span>
            </div>
            <button type="button" onClick={checkoutHandler} className="btn-primary w-full flex items-center justify-center gap-3">
              Continue to checkout <ArrowRight size={16} />
            </button>
            <Link to="/shop" className="block text-center text-xs text-slate-500 hover:text-slate-900 mt-5">Continue shopping</Link>
          </aside>
        </div>
      )}
    </section>
  );
};

export default CartPage;
