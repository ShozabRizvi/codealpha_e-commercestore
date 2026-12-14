import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';
import type { Product } from '../data/products';
import ProductCard from '../components/ProductCard';

const Shop: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<string>('none');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  useEffect(() => {
    const handler = window.setTimeout(() => setDebouncedSearch(searchTerm), 250);
    return () => window.clearTimeout(handler);
  }, [searchTerm]);

  useEffect(() => {
    const result = products.filter((product) =>
      product.name.toLowerCase().includes(debouncedSearch.trim().toLowerCase())
    );

    if (sortOrder === 'asc') result.sort((a, b) => a.price - b.price);
    if (sortOrder === 'desc') result.sort((a, b) => b.price - a.price);

    setFilteredProducts(result);
  }, [debouncedSearch, sortOrder]);

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border-b border-stone-200 pb-9 sm:pb-12"
      >
        <p className="section-kicker mb-4">The complete edit / Koda</p>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-serif text-5xl tracking-tight text-stone-900 sm:text-6xl">Shop all.</h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-stone-500">
              A focused collection of wardrobe essentials. Find your fit, explore the details and make each piece your own.
            </p>
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-400">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'} available
          </p>
        </div>
      </motion.div>

      <div className="flex flex-col gap-4 border-b border-stone-200 py-6 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-sm">
          <Search size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            placeholder="Search the collection"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search products"
            className="input-minimal pl-7 pr-3"
          />
        </label>

        <label className="flex items-center gap-3 sm:w-auto">
          <SlidersHorizontal size={15} className="shrink-0 text-stone-400" />
          <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.15em] text-stone-400">Sort by</span>
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            aria-label="Sort products"
            className="input-minimal min-w-0 cursor-pointer py-3 sm:w-52"
          >
            <option value="none">Featured</option>
            <option value="asc">Price: low to high</option>
            <option value="desc">Price: high to low</option>
          </select>
        </label>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid py-8 sm:py-10">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: (index % 3) * 0.06 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
          <p className="section-kicker mb-3">No matching pieces</p>
          <h2 className="font-serif text-3xl text-stone-900">Try another search.</h2>
          <p className="mt-2 text-sm text-stone-500">We could not find a product with that name.</p>
          <button type="button" onClick={() => setSearchTerm('')} className="btn-secondary mt-6">Clear search</button>
        </div>
      )}
    </div>
  );
};

export default Shop;
