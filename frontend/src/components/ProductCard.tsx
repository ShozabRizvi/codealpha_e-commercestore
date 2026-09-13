import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="product-card group block">
      <div className="aspect-[4/5] overflow-hidden mb-6">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover bg-slate-50 group-hover:scale-105 transition-transform duration-700 ease-out" />
      </div>
      <div className="flex flex-col items-center text-center">
        <h3 className="text-sm font-medium text-slate-900 mb-2">{product.name}</h3>
        <span className="text-sm text-slate-500">${product.price.toFixed(2)}</span>
      </div>
    </Link>
  );
};

export default ProductCard;
