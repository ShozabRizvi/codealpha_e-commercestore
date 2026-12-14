import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Collections: React.FC = () => {
  const essentials = products.filter((product) => ['1', '4', '5'].includes(product.id));
  const outerwearAndDenim = products.filter((product) => ['2', '3', '6'].includes(product.id));

  const renderCollection = (items: typeof products, number: string, title: string, description: string) => (
    <section className="mb-16 border-t border-stone-200 pt-7 sm:mb-24 sm:pt-9">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-11 sm:flex-row sm:items-end">
        <div>
          <p className="section-kicker mb-3">Collection {number}</p>
          <h2 className="font-serif text-3xl tracking-tight text-stone-900 sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-lg text-xs leading-6 text-stone-500 sm:text-sm">{description}</p>
        </div>
        <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-stone-400">
          {items.length.toString().padStart(2, '0')} selected pieces
        </span>
      </div>
      <div className="product-grid">
        {items.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-45px' }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.07 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 flex flex-col justify-between gap-6 border-b border-stone-200 pb-10 sm:mb-16 sm:flex-row sm:items-end sm:pb-14"
      >
        <div>
          <p className="section-kicker mb-4">Curated by Koda</p>
          <h1 className="font-serif text-5xl tracking-tight text-stone-900 sm:text-6xl">The collections.</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-stone-500">
            Explore the wardrobe by mood and purpose. Each edit brings together pieces that feel natural side by side.
          </p>
        </div>
        <Link to="/shop" className="inline-flex items-center gap-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-600 transition-colors hover:text-stone-950">
          Browse every piece <ArrowRight size={14} />
        </Link>
      </motion.div>

      {renderCollection(essentials, '01', 'The essentials', 'The reliable foundations: easy layers, considered shirts and pieces to reach for every day.')}
      {renderCollection(outerwearAndDenim, '02', 'Outerwear & texture', 'Layering pieces and tactile favourites that bring depth to a simple wardrobe.')}
    </div>
  );
};

export default Collections;
