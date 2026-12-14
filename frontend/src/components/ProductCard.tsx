import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '../data/products';
import { formatPrice } from '../utils/price';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <Link
      to={`/product/${product.id}`}
      aria-label={`View ${product.name}`}
      className="product-card group"
    >
      <div className="koda-image relative mb-4 aspect-[4/5] overflow-hidden rounded-[2px] sm:mb-5">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between bg-gradient-to-t from-black/45 to-transparent px-3 pb-3 pt-10 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:px-4 sm:pb-4">
          <span className="text-[9px] font-semibold uppercase tracking-[0.16em]">Discover piece</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/70">
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </span>
        </div>
      </div>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[12px] font-medium leading-5 text-stone-900 transition-colors group-hover:text-stone-500 sm:text-sm">
            {product.name}
          </h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-stone-400">Koda essentials</p>
        </div>
        <span className="shrink-0 pt-0.5 text-xs font-medium tabular-nums text-stone-700 sm:text-sm">
          {formatPrice(product.price)}
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;
