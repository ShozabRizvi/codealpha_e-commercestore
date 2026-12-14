import React from 'react';

const ProductGraphic: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <div className={`flex items-center justify-center bg-[#eeede7] ${className}`}>
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="20" y="20" width="80" height="80" stroke="#b9b6ad" strokeWidth="1" />
      <path d="M20 20L100 100M100 20L20 100" stroke="#b9b6ad" strokeWidth="1" />
      <circle cx="60" cy="60" r="24" stroke="#b9b6ad" strokeWidth="1" fill="#f8f7f3" />
    </svg>
  </div>
);

export default ProductGraphic;
