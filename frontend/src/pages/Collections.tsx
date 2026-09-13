import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Collections: React.FC = () => {
  const essentials = products.filter(p => ['1', '4', '5'].includes(p.id));
  const outerwearAndDenim = products.filter(p => ['2', '3', '6'].includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <h1 className="text-5xl font-bold tracking-tighter text-slate-900 mb-24 text-center">
        Collections
      </h1>

      <section className="mb-32">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-16 border-b border-slate-100 pb-4">
          The Essentials
        </h2>
        <div className="product-grid">
          {essentials.map((product, index) => (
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

      <section className="mb-32">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-16 border-b border-slate-100 pb-4">
          Outerwear & Denim
        </h2>
        <div className="product-grid">
          {outerwearAndDenim.map((product, index) => (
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

export default Collections;
