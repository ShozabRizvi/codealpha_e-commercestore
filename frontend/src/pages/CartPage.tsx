import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatPrice } from '../utils/price';

const CartPage: React.FC = () => {
  const { cartItems, addToCart, removeFromCart } = useStore();
  const navigate = useNavigate();

  const checkoutHandler = () => {
    navigate('/login?redirect=/checkout');
  };

  return (
    <div className="animate-in fade-in duration-500">
      <h1 className="text-3xl font-bold tracking-tight mb-10 border-b border-white/10 pb-6 text-zinc-100">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="glass-panel p-12 text-center rounded-xl border border-white/5 bg-zinc-900/40">
          <p className="text-zinc-400 text-lg mb-6">Your cart is currently empty.</p>
          <Link to="/" className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium transition-colors">
            Return to Store <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.productId} className="glass-panel p-6 flex flex-col sm:flex-row items-center justify-between rounded-xl hover:border-zinc-700 transition-colors bg-zinc-900/40 border border-white/5">
                <div className="flex items-center space-x-6 w-full sm:w-auto mb-6 sm:mb-0">
                  <div className="w-24 h-24 bg-zinc-800 rounded-md overflow-hidden flex-shrink-0">
                     <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <Link to={`/product/${item.productId}`} className="font-semibold text-lg hover:text-blue-400 transition-colors line-clamp-2 max-w-[280px] text-zinc-100">
                    {item.name}
                  </Link>
                </div>

                <div className="flex items-center space-x-8 w-full sm:w-auto justify-between sm:justify-end">
                  <span className="mono-text font-bold text-lg text-zinc-100">{formatPrice(item.price)}</span>
                  <select
                    value={item.qty}
                    onChange={(e) => addToCart({ ...item, qty: Number(e.target.value) })}
                    className="bg-zinc-800 border border-zinc-700 text-white px-3 py-2 rounded-md outline-none focus:border-blue-500 transition-colors cursor-pointer"
                  >
                    {[...Array(10).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>{x + 1}</option>
                    ))}
                  </select>

                  <button 
                    onClick={() => removeFromCart(item.productId)}
                    className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-md transition-all"
                    aria-label="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="glass-panel p-8 rounded-xl sticky top-24 bg-zinc-900/60 border border-white/5 shadow-xl">
              <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-4 text-zinc-100">Order Summary</h2>
              
              <div className="flex justify-between items-center mb-5">
                <span className="text-zinc-400">Total Items</span>
                <span className="font-semibold text-zinc-100">
                  {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                </span>
              </div>
              
              <div className="flex justify-between items-center mb-8 pb-8 border-b border-white/10">
                <span className="text-zinc-400">Subtotal</span>
                <span className="mono-text font-bold text-3xl text-zinc-100">
                  {formatPrice(cartItems.reduce((acc, item) => acc + item.qty * item.price, 0))}
                </span>
              </div>

              <button
                onClick={checkoutHandler}
                className="w-full bg-cyan-500 text-zinc-950 py-4 rounded-lg font-bold tracking-wide hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-400/25 transition-all flex items-center justify-center"
              >
                Proceed to Checkout
                <ArrowRight size={20} className="ml-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
