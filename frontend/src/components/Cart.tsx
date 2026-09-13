import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, TrashIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useStore } from '../store/useStore';

const Cart: React.FC = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, clearCart } = useStore();
  const [view, setView] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = subtotal > 0 ? 10 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => setView('cart'), 400); // reset view after animation
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    setView('success');
  };

  const variants = {
    enter: { x: "100%", opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-900/40 z-40"
          />
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeOut" }}
            className="cart-drawer"
          >
            <div className="max-w-4xl mx-auto min-h-[50vh] relative overflow-hidden">
              <AnimatePresence mode="wait">
                {view === 'cart' && (
                  <motion.div
                    key="cart"
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex justify-between items-center mb-12">
                      <h2 className="text-2xl font-bold tracking-tight text-slate-900">Your Bag</h2>
                      <button onClick={handleClose} className="text-slate-400 hover:text-black transition-colors">
                        <XMarkIcon className="w-8 h-8" />
                      </button>
                    </div>

                    {cartItems.length === 0 ? (
                      <div className="text-center py-12 text-slate-500">Your bag is empty.</div>
                    ) : (
                      <div className="space-y-8">
                        {cartItems.map((item) => (
                          <div key={item.cartId} className="flex justify-between items-center border-b border-slate-100 pb-6">
                            <div className="flex flex-col">
                              <span className="font-medium text-slate-900">{item.name}</span>
                              {item.size && <span className="text-sm text-slate-500 mt-1">Size: {item.size}</span>}
                              <span className="text-sm text-slate-500 mt-1">Qty: {item.qty}</span>
                            </div>
                            <div className="flex items-center space-x-6">
                              <span className="font-medium">${(item.price * item.qty).toFixed(2)}</span>
                              <button onClick={() => removeFromCart(item.cartId)} className="text-slate-400 hover:text-red-500 transition-colors">
                                <TrashIcon className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        ))}
                        
                        <div className="flex justify-between items-center pt-6">
                          <span className="text-lg font-bold text-slate-900">Subtotal</span>
                          <span className="text-lg font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                        </div>
                        
                        <div className="pt-8">
                          <button onClick={() => setView('checkout')} className="btn-primary w-full py-5 text-base">Secure Checkout</button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {view === 'checkout' && (
                  <motion.div
                    key="checkout"
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex justify-between items-center mb-12">
                      <div className="flex items-center">
                        <button onClick={() => setView('cart')} className="text-slate-400 hover:text-black transition-colors mr-4">
                          <ArrowLeftIcon className="w-6 h-6" />
                        </button>
                        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Checkout</h2>
                      </div>
                      <button onClick={handleClose} className="text-slate-400 hover:text-black transition-colors">
                        <XMarkIcon className="w-8 h-8" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <form onSubmit={handlePlaceOrder} className="space-y-6">
                        <input required type="email" placeholder="Email" className="input-minimal" />
                        <input required type="text" placeholder="Shipping Address" className="input-minimal" />
                        <input required type="text" placeholder="Card Number" className="input-minimal" />
                        
                        <button type="submit" className="btn-primary w-full py-5 text-base mt-8">Place Order</button>
                      </form>

                      <div className="bg-slate-50 p-8">
                        <h3 className="font-bold text-slate-900 mb-6">Order Summary</h3>
                        <div className="space-y-4 text-sm text-slate-600 mb-6">
                          <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>${shipping.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Tax (8%)</span>
                            <span>${tax.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center pt-6 border-t border-slate-200">
                          <span className="text-lg font-bold text-slate-900">Total</span>
                          <span className="text-lg font-bold text-slate-900">${total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {view === 'success' && (
                  <motion.div
                    key="success"
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center justify-center py-24"
                  >
                    <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Thank you.</h2>
                    <p className="text-slate-500 mb-12">Your order has been placed successfully.</p>
                    <button onClick={handleClose} className="btn-secondary">Continue Shopping</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
