import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { formatPrice } from '../utils/price';

interface Product {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  rating: number;
  numReviews: number;
}

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <div className="glass-panel group hover:border-cyan-400 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/20 transition-all duration-300 overflow-hidden flex flex-col h-full bg-zinc-900/40">
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden aspect-video bg-zinc-800">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent opacity-60"></div>
      </Link>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`} className="hover:text-cyan-400 transition-colors">
            <h3 className="font-bold text-lg leading-tight tracking-wide">{product.name}</h3>
          </Link>
        </div>
        
        <div className="flex items-center space-x-1 mb-4 text-cyan-400/80">
          <Star size={14} className="fill-current text-cyan-400" />
          <span className="text-xs font-medium mono-text">{product.rating}</span>
          <span className="text-xs text-zinc-500">({product.numReviews})</span>
        </div>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
          <span className="text-xl font-semibold mono-text text-zinc-100">{formatPrice(product.price)}</span>
          <Link 
            to={`/product/${product.id}`}
            className="text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-4 py-2 rounded-md hover:bg-cyan-400 hover:text-zinc-950 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
