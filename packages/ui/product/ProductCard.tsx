import React from 'react';
import { Product } from '@stylevista/types';
import { apiClient } from '@stylevista/api-client';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const handleAffiliateClick = async () => {
    try {
      const res = await apiClient.affiliate.click(product.id);
      window.location.href = res.redirectUrl;
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="border p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <img src={product.images[0] || 'https://via.placeholder.com/150'} alt={product.title} className="w-full h-48 object-cover rounded-md mb-2" />
      <h3 className="font-bold text-lg">{product.title}</h3>
      <p className="text-gray-500 mb-2">{product.brand}</p>
      <div className="flex justify-between items-center mt-4">
        <span className="font-bold">{product.currency} {product.price}</span>
        <button onClick={handleAffiliateClick} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm">
          Shop Now
        </button>
      </div>
    </div>
  );
}
