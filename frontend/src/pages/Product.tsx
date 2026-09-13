import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import type { Product } from '../data/products';
import { useStore } from '../store/useStore';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const { addToCart, setIsCartOpen } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>('');

  if (!product) {
    return <div className="min-h-[50vh] flex items-center justify-center text-slate-500">Product not found.</div>;
  }

  const isOutOfStock = Boolean(selectedSize && product.stock?.[selectedSize] === 0);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size.');
      return;
    }
    if (isOutOfStock) return;
    
    addToCart({
      cartId: `${product.id}-${selectedSize}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      size: selectedSize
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
          className="bg-slate-50 w-full h-[60vh] lg:h-full flex items-center justify-center overflow-hidden rounded-sm"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-sm" />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">{product.name}</h1>
          <p className="text-2xl font-medium text-slate-500 mb-8">${product.price.toFixed(2)}</p>
          <p className="text-slate-600 leading-relaxed mb-12">{product.description}</p>
          
          <div className="mb-12">
            <h3 className="text-sm font-semibold tracking-widest uppercase text-slate-900 mb-4">Size</h3>
            <div className="flex space-x-4">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={handleAddToCart} 
              disabled={isOutOfStock}
              className={`btn-primary flex-1 py-5 ${isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button className="btn-secondary flex-1 py-5">
              Buy Now
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductPage;
