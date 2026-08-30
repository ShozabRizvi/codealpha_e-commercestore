import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useStore } from '../store/useStore';
import { CheckCircle } from 'lucide-react';
import { formatPrice } from '../utils/price';

const CheckoutPage: React.FC = () => {
  const { cartItems, userInfo, clearCart } = useStore();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState('123 Cyber Street, Matrix City');
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    }
  }, [userInfo, navigate]);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = 0.15 * itemsPrice;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const placeOrderHandler = async () => {
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo?.token}`,
        },
      };

      const { data } = await axios.post(
        'http://localhost:5000/api/orders',
        {
          orderItems: cartItems,
          shippingPrice,
          taxPrice,
          totalPrice,
        },
        config
      );

      setOrderId(data.id);
      setSuccess(true);
      clearCart();
    } catch (error) {
      console.error(error);
    }
  };

  if (success) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] animate-in fade-in zoom-in duration-500">
        <div className="glass-panel p-12 text-center rounded-2xl border border-green-500/30 bg-zinc-900/60 shadow-xl shadow-green-900/20 max-w-lg w-full">
          <CheckCircle size={80} className="text-green-500 mx-auto mb-8 animate-bounce" />
          <h2 className="text-3xl font-bold tracking-tight mb-4 text-zinc-100">Order Confirmed</h2>
          <p className="text-zinc-400 mb-2">Thank you for your purchase.</p>
          <p className="mono-text text-sm text-zinc-500 mb-8 bg-black/40 py-2 rounded-md">Order ID: {orderId}</p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-white px-6 py-3 rounded-lg transition-all font-medium"
          >
            Return to Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <h1 className="text-3xl font-bold tracking-tight mb-10 border-b border-white/10 pb-6 text-zinc-100">
        Checkout Process
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-8">
          <div className="glass-panel p-8 rounded-xl bg-zinc-900/40 border-white/5">
            <h2 className="text-xl font-bold mb-6 text-zinc-100">Shipping Details</h2>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-zinc-400 mb-2">Delivery Address</label>
              <input
                type="text"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-white p-4 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>
          
          <div className="glass-panel p-8 rounded-xl bg-zinc-900/40 border-white/5">
            <h2 className="text-xl font-bold mb-6 text-zinc-100">Payment Method</h2>
            <div className="flex items-center space-x-3 bg-zinc-950 p-4 rounded-lg border border-zinc-800">
              <input type="radio" checked readOnly className="w-5 h-5 text-blue-500 border-zinc-700 bg-zinc-800" />
              <label className="font-medium text-zinc-200">Secure Credit Transfer</label>
            </div>
          </div>
        </div>

        <div>
          <div className="glass-panel p-8 rounded-xl bg-zinc-900/60 border-white/5 sticky top-24">
            <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-4 text-zinc-100">Order Summary</h2>
            
            <div className="space-y-4 mb-6 pb-6 border-b border-white/10">
              <div className="flex justify-between text-zinc-400">
                <span>Items:</span>
                <span className="mono-text text-zinc-200">{formatPrice(itemsPrice)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Shipping:</span>
                <span className="mono-text text-zinc-200">{formatPrice(shippingPrice)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Tax (15%):</span>
                <span className="mono-text text-zinc-200">{formatPrice(taxPrice)}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-8">
              <span className="text-zinc-300 font-medium">Total:</span>
              <span className="mono-text font-bold text-3xl text-cyan-400">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <button
              onClick={placeOrderHandler}
              disabled={cartItems.length === 0}
              className="w-full bg-cyan-500 text-zinc-950 py-4 rounded-lg font-bold tracking-wide hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-400/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
