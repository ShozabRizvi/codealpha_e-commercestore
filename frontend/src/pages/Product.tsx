import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { useStore } from '../store/useStore';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((item) => item.id === id);
  const { addToCart, setIsCartOpen } = useStore();
  const [selectedSize, setSelectedSize] = useState('');

  if (!product) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-slate-500">
        Product not found.
      </div>
    );
  }

  const isOutOfStock = Boolean(selectedSize && product.stock?.[selectedSize] === 0);

  const handleAddToCart = () => {
    if (!selectedSize) {
      window.alert('Please select a size.');
      return;
    }
    if (isOutOfStock) return;

    addToCart({
      cartId: `${product.id}-${selectedSize}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      size: selectedSize,
      imageUrl: product.image,
    });
    setIsCartOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-24">
      <div className="pdp-grid">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-slate-50 w-full min-h-[420px] lg:min-h-[640px] flex items-center justify-center overflow-hidden rounded-sm"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-4">The Koda edit</p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">{product.name}</h1>
          <p className="text-2xl font-medium text-slate-700 mb-8">${product.price.toFixed(2)}</p>
          <p className="text-slate-600 leading-relaxed mb-10">{product.description}</p>

          <div className="mb-10">
            <h2 className="text-sm font-semibold tracking-widest uppercase text-slate-900 mb-4">Select size</h2>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => {
                const unavailable = product.stock?.[size] === 0;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={unavailable}
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                    className={`size-btn ${selectedSize === size ? 'selected' : ''} ${unavailable ? 'opacity-30 cursor-not-allowed line-through' : ''}`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="btn-primary w-full py-5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isOutOfStock ? 'Out of stock' : 'Add to bag'}
          </button>
          <p className="text-xs text-slate-400 mt-4">Demo storefront. No payment is collected.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductPage;
