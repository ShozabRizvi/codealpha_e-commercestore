import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const heroImages = [
  '/tshirt.jpg',
  '/jeans.jpg',
  '/overcoat.jpg',
  '/trousers.jpg',
  '/oxford.jpg',
  '/crewneck.jpg'
];

const HomePage: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % heroImages.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bg-white">
      <section className="min-h-[78vh] border-b border-slate-100 flex items-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 w-full py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="flex flex-col justify-center order-2 lg:order-1"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400 mb-6">The essential collection</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.055em] text-slate-900 mb-7 leading-[0.98]">
                Everyday pieces.<br />Considered well.
              </h1>
              <p className="text-slate-500 mb-9 text-base sm:text-lg font-light leading-relaxed max-w-md">
                A thoughtfully curated wardrobe built around clean lines, quality textures and timeless essentials.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/shop" className="btn-primary inline-flex items-center justify-center">Explore the store</Link>
                <Link to="/collections" className="btn-secondary inline-flex items-center justify-center">View collections</Link>
              </div>
              <p className="text-[11px] text-slate-400 mt-8 tracking-wide">A STUDY IN SIMPLICITY · KODA STORE</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
              className="relative w-full h-[48vh] min-h-[340px] md:h-[62vh] lg:h-[70vh] overflow-hidden bg-slate-50 order-1 lg:order-2"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={heroImages[currentIndex]}
                  alt="Featured Koda collection"
                  initial={{ opacity: 0, scale: 1.035 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </AnimatePresence>
              <div className="absolute bottom-5 left-5 text-white text-[10px] uppercase tracking-[0.2em] drop-shadow">
                Koda / The essentials
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 lg:py-28">
        <div className="flex justify-between items-end gap-5 mb-10 lg:mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-3">Selected for you</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">New arrivals</h2>
          </div>
          <Link to="/shop" className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 hover:text-slate-900">View all products ↗</Link>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.06 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        <Link to="/shop" className="sm:hidden block text-center mt-10 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">View all products ↗</Link>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div><p className="text-sm font-semibold text-slate-900 mb-2">Thoughtful design</p><p className="text-sm text-slate-500">Simple forms and everyday versatility.</p></div>
          <div><p className="text-sm font-semibold text-slate-900 mb-2">Easy browsing</p><p className="text-sm text-slate-500">Explore products and curated collections.</p></div>
          <div><p className="text-sm font-semibold text-slate-900 mb-2">A smooth experience</p><p className="text-sm text-slate-500">A responsive shopping demo from discovery to checkout.</p></div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
