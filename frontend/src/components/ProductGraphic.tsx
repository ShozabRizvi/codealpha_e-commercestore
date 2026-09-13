import React from 'react';

const ProductGraphic: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <div className="bg-slate-50 flex items-center justify-center">
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="80" height="80" stroke="#cbd5e1" strokeWidth="1" />
      <path d="M20 20L100 100M100 20L20 100" stroke="#cbd5e1" strokeWidth="1" />
      <circle cx="60" cy="60" r="24" stroke="#cbd5e1" strokeWidth="1" fill="#f8fafc" />
    </svg>
  </div>
);

export default ProductGraphic;
