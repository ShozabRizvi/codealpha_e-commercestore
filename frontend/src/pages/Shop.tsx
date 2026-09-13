import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import type { Product } from '../data/products';
import ProductCard from '../components/ProductCard';

const Shop: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<string>('none');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Filter and Sort
  useEffect(() => {
    let result = products.filter(p => p.name.toLowerCase().includes(debouncedSearch.toLowerCase()));
    
    if (sortOrder === 'asc') {
      result = result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      result = result.sort((a, b) => b.price - a.price);
    }
    
    setFilteredProducts([...result]);
  }, [debouncedSearch, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <h1 className="text-5xl font-bold tracking-tighter text-slate-900 mb-16 text-center">
        Shop
      </h1>
      
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-6 md:space-y-0">
        <div className="w-full md:w-1/3">
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-minimal w-full"
          />
        </div>
        
        <div className="w-full md:w-auto">
          <select 
            value={sortOrder} 
            onChange={(e) => setSortOrder(e.target.value)}
            className="input-minimal appearance-none pr-8 cursor-pointer"
          >
            <option value="none">Sort By</option>
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center text-slate-500 py-12">
            No products match your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
