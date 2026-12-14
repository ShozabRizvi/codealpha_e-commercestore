import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { products } from '../data/products';
import { useStore } from '../store/useStore';
import { formatPrice } from '../utils/price';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((item) => item.id === id);
  const addToCart = useStore((state) => state.addToCart);
  const setIsCartOpen = useStore((state) => state.setIsCartOpen);
  const [selectedSize, setSelectedSize] = useState('');
  const [sizeMessage, setSizeMessage] = useState('');

  if (!product) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center px-5 text-center">
        <p className="section-kicker mb-3">Koda / Catalogue</p>
        <h1 className="font-serif text-4xl text-stone-900">Piece not found.</h1>
        <Link to="/shop" className="btn-secondary mt-7">Back to the store <ArrowRight size={14} /></Link>
      </div>
    );
  }

  const isOutOfStock = Boolean(selectedSize && product.stock?.[selectedSize] === 0);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeMessage('Please select an available size before adding this piece to your bag.');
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
    setSizeMessage('');
    setIsCartOpen(true);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
      <Link to="/shop" className="mb-8 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-500 transition-colors hover:text-stone-950">
        <ArrowLeft size={14} /> Back to shop
      </Link>

      <div className="pdp-grid">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="relative overflow-hidden bg-[#eeede7]"
        >
          <div className="aspect-[4/5] w-full sm:aspect-[5/6] lg:aspect-[4/5]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-4 left-4 bg-[#f8f7f3]/90 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-stone-600 backdrop-blur-sm sm:bottom-6 sm:left-6">
            Koda / Everyday essentials
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.12 }}
          className="flex flex-col justify-center py-2 lg:sticky lg:top-32 lg:py-8"
        >
          <p className="section-kicker mb-5">The Koda edit / {product.id.padStart(2, '0')}</p>
          <h1 className="max-w-xl font-serif text-4xl leading-[1.05] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            {product.name}
          </h1>
          <p className="mt-5 text-xl font-medium tracking-tight text-stone-800">{formatPrice(product.price)}</p>
          <div className="my-8 h-px w-full bg-stone-200" />
          <p className="max-w-lg text-sm leading-7 text-stone-500">{product.description}</p>

          <div className="mt-9">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.17em] text-stone-800">Select your size</h2>
              <span className="text-[10px] text-stone-400">Choose one to continue</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => {
                const unavailable = product.stock?.[size] === 0;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={unavailable}
                    aria-pressed={selectedSize === size}
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeMessage('');
                    }}
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            {sizeMessage && <p role="alert" className="mt-3 text-xs text-rose-700">{sizeMessage}</p>}
          </div>

          <div className="mt-9">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="btn-primary w-full py-[18px]"
            >
              {isOutOfStock ? 'Currently unavailable' : 'Add to shopping bag'}
              <ArrowRight size={15} />
            </button>
            <div className="mt-5 flex items-center gap-2 text-[10px] leading-5 text-stone-400">
              <ShieldCheck size={14} strokeWidth={1.5} />
              <span>Demo storefront · No payment is collected.</span>
            </div>
          </div>

          <div className="mt-10 border-t border-stone-200 pt-6">
            <div className="flex items-center gap-3 text-xs text-stone-600">
              <Check size={15} className="text-stone-500" strokeWidth={1.5} />
              <span>Designed for repeat wear and everyday styling.</span>
            </div>
            <div className="mt-3 flex items-center gap-3 text-xs text-stone-600">
              <Check size={15} className="text-stone-500" strokeWidth={1.5} />
              <span>Available sizes are shown above.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductPage;
