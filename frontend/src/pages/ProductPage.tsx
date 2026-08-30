import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star, Check } from 'lucide-react';
import axios from 'axios';
import { useStore } from '../store/useStore';
import { formatPrice } from '../utils/price';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<any>(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch product details.');
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      qty,
    });
    navigate('/cart');
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64"><div className="mono-text text-zinc-400 animate-pulse text-sm">Loading details...</div></div>;
  }

  if (error || !product) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-400 bg-red-400/10 border border-red-400/20 px-6 py-4 rounded-lg">
          {error || 'Product not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center text-zinc-400 hover:text-white mb-8 transition-colors text-sm font-medium focus:outline-none"
      >
        <ArrowLeft size={16} className="mr-2" />
        Go Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image Section */}
        <div className="glass-panel aspect-square overflow-hidden rounded-xl bg-zinc-900 flex items-center justify-center p-0">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Details Section */}
        <div className="flex flex-col">
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-100">{product.name}</h1>
          
          <div className="flex items-center mb-8 space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                className={i < Math.round(product.rating) ? "text-cyan-400 fill-current" : "text-zinc-700"}
              />
            ))}
            <span className="text-sm text-zinc-400 ml-3 font-medium">({product.numReviews} Reviews)</span>
          </div>

          <div className="glass-panel p-8 mb-8 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/10">
              <span className="text-zinc-400 font-medium">Price</span>
              <span className="text-3xl font-bold mono-text text-zinc-100">{formatPrice(product.price)}</span>
            </div>
            
            <div className="flex justify-between items-center mb-8">
              <span className="text-zinc-400 font-medium">Availability</span>
              <div className="flex items-center space-x-2">
                {product.countInStock > 0 ? (
                  <>
                    <Check size={16} className="text-cyan-400" />
                    <span className="font-semibold text-cyan-400">In Stock</span>
                  </>
                ) : (
                  <span className="font-semibold text-red-500">Out of Stock</span>
                )}
              </div>
            </div>

            {product.countInStock > 0 && (
              <div className="flex justify-between items-center mb-8">
                <span className="text-zinc-400 font-medium">Quantity</span>
                <select
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="bg-zinc-900 border border-zinc-700 text-white px-4 py-2 rounded-md outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all cursor-pointer"
                >
                  {[...Array(product.countInStock).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>{x + 1}</option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={handleAddToCart}
              disabled={product.countInStock === 0}
              className={`w-full py-4 rounded-lg flex items-center justify-center font-bold tracking-wide transition-all shadow-lg ${
                product.countInStock > 0 
                  ? 'bg-cyan-500 text-zinc-950 hover:bg-cyan-400 hover:shadow-cyan-400/25' 
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              }`}
            >
              <ShoppingCart size={20} className="mr-3" />
              {product.countInStock > 0 ? 'Add to Cart' : 'Unavailable'}
            </button>
          </div>

          <div className="mt-2">
            <h3 className="text-zinc-100 font-semibold text-lg mb-4">Product Overview</h3>
            <p className="text-zinc-400 leading-relaxed text-base">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
