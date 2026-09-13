import React, { useState, useEffect } from 'react';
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
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="min-h-[90vh] border-b border-slate-100 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full py-12 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col justify-center"
            >
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-slate-900 mb-8 leading-tight">
                The Essential <br />Collection.
              </h1>
              <p className="text-slate-500 mb-12 text-lg font-light leading-relaxed">
                Uncompromising quality. <br />Radical simplicity.
              </p>
              <div>
                <button className="btn-primary">Shop Now</button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              className="relative w-full h-[50vh] md:h-[70vh] lg:h-[80vh] overflow-hidden rounded-3xl bg-slate-50"
            >
              <AnimatePresence>
                <motion.img 
                  key={currentIndex}
                  src={heroImages[currentIndex]}
                  alt="The Essential Collection"
                  initial={{ x: "-100%", opacity: 1 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: "100%", opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.4, 0.0, 0.2, 1] }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">New Arrivals</h2>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-widest">View All</a>
        </div>
        
        <div className="product-grid">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
