import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to load Hardware Grid from server.');
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Featured Hardware</h1>
        <div className="mono-text text-xs tracking-widest text-zinc-500 bg-zinc-900 px-3 py-1 rounded-full border border-white/5">
          STATUS: ONLINE
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="mono-text text-zinc-400 animate-pulse text-sm">Loading Hardware Grid...</div>
        </div>
      ) : error ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-red-400 bg-red-400/10 border border-red-400/20 px-6 py-4 rounded-lg">
            {error}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
