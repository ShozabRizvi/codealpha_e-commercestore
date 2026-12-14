import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { useStore } from '../store/useStore';
import api, { isShowcaseMode } from '../lib/api';
import { formatPrice } from '../utils/price';

interface CreatedOrder {
  id: string;
}

const CheckoutPage: React.FC = () => {
  const cartItems = useStore((state) => state.cartItems);
  const userInfo = useStore((state) => state.userInfo);
  const clearCart = useStore((state) => state.clearCart);
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );
  const shipping = subtotal > 0 && subtotal <= 100 ? 10 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  useEffect(() => {
    if (!userInfo) navigate('/login?redirect=/checkout', { replace: true });
    else if (cartItems.length === 0 && !orderId) navigate('/cart', { replace: true });
  }, [userInfo, cartItems.length, navigate, orderId]);

  const placeOrder = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      if (isShowcaseMode) {
        setOrderId(`KODA-DEMO-${Date.now().toString().slice(-8)}`);
        clearCart();
        return;
      }

      const { data } = await api.post<CreatedOrder>('/orders', {
        shippingAddress: shippingAddress.trim(),
        orderItems: cartItems.map((item) => ({
          productId: item.productId,
          qty: item.qty,
          size: item.size,
        })),
      });

      setOrderId(data.id);
      clearCart();
    } catch (error: unknown) {
      const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(message || 'Your order could not be placed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <section className="min-h-[65vh] px-5 py-20 flex items-center justify-center">
        <div className="max-w-lg text-center">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-6" strokeWidth={1.5} />
          <p className="text-xs uppercase tracking-[0.2em] text-stone-400 mb-3">Order recorded</p>
          <h1 className="text-3xl font-semibold text-stone-900 mb-4">Thank you for your order.</h1>
          <p className="text-stone-500 mb-3">{isShowcaseMode ? "Your sample order was simulated in this browser for the GitHub Pages showcase." : "Your demo order has been saved successfully."}</p>
          <p className="text-xs text-stone-400 mb-8 break-all">Order reference: {orderId}</p>
          <p className="text-xs text-stone-400 mb-8">{isShowcaseMode ? "No account, delivery details or payment information was sent to a server." : "This is a demonstration checkout. No payment has been collected."}</p>
          <Link to="/shop" className="btn-primary inline-block">Continue shopping</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 py-14 lg:py-20">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 mb-8">
        <ArrowLeft size={16} /> Back to bag
      </Link>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-stone-400 mb-3">Almost there</p>
          <h1 className="font-serif text-4xl tracking-tight text-stone-900 mb-8 sm:text-5xl">Checkout</h1>

          {error && <p role="alert" className="bg-red-50 border border-red-100 text-red-700 p-4 text-sm mb-6">{error}</p>}

          <form onSubmit={placeOrder} className="space-y-6">
            <div>
              <label htmlFor="checkout-name" className="block text-sm font-medium text-stone-700 mb-2">Name</label>
              <input id="checkout-name" value={userInfo?.name || ''} readOnly
                className="w-full bg-[#efeee8] border border-stone-200 px-4 py-3 text-sm text-stone-500" />
            </div>
            <div>
              <label htmlFor="checkout-email" className="block text-sm font-medium text-stone-700 mb-2">Email</label>
              <input id="checkout-email" value={userInfo?.email || ''} readOnly
                className="w-full bg-[#efeee8] border border-stone-200 px-4 py-3 text-sm text-stone-500" />
            </div>
            <div>
              <label htmlFor="shipping-address" className="block text-sm font-medium text-stone-700 mb-2">{isShowcaseMode ? "Optional demo note" : "Delivery address"}</label>
              <textarea id="shipping-address" required={!isShowcaseMode} minLength={isShowcaseMode ? undefined : 8} rows={3} value={shippingAddress}
                onChange={(event) => setShippingAddress(event.target.value)}
                className="w-full border border-stone-200 px-4 py-3 text-sm outline-none focus:border-stone-800 resize-y"
                placeholder={isShowcaseMode ? "You can leave this blank; nothing is sent or saved." : "House number, street, city, state and PIN code"} />
            </div>
            <button type="submit" disabled={isSubmitting || cartItems.length === 0}
              className="btn-primary w-full sm:w-auto min-w-56 disabled:opacity-60 disabled:cursor-not-allowed">
              {isSubmitting ? 'Saving order…' : 'Place demo order'}
            </button>
            <p className="text-xs text-stone-400">Demo checkout only. No card information is requested and no payment is processed.</p>
          </form>
        </div>

        <aside className="h-fit bg-[#efeee8] p-7 sm:p-8">
          <h2 className="text-lg font-semibold text-stone-900 mb-7">Order summary</h2>
          <div className="space-y-4 mb-7">
            {cartItems.map((item) => (
              <div key={item.cartId} className="flex justify-between gap-4 text-sm">
                <span className="text-stone-500">{item.name} × {item.qty}{item.size ? ` · ${item.size}` : ''}</span>
                <span className="text-slate-800 whitespace-nowrap">{formatPrice(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-stone-200 pt-5 space-y-3 text-sm">
            <div className="flex justify-between text-stone-500"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-stone-500"><span>Shipping</span><span>{formatPrice(shipping)}</span></div>
            <div className="flex justify-between text-stone-500"><span>Estimated tax (8%)</span><span>{formatPrice(tax)}</span></div>
          </div>
          <div className="border-t border-stone-200 mt-5 pt-5 flex justify-between items-center">
            <span className="font-semibold text-stone-900">Total</span>
            <span className="text-xl font-semibold text-stone-900">{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default CheckoutPage;
