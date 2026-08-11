'use client';

import React, { useEffect, useState } from 'react';
import { apiClient } from '@stylevista/api-client';
import { Product } from '@stylevista/types';

export default function StyleVistaHome() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await apiClient.products.search('test');
        setProducts(data);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto font-sans">
      <h1 className="text-3xl font-bold mb-6">StyleVista - Vertical Slice Preview</h1>
      <p className="mb-4 text-gray-600">
        This is a demonstration of the API boundary. The data below is being fetched securely 
        from the new `api.stylevista.com` (currently our Express backend mockup) via the `@stylevista/api-client` package, 
        using the generic `Product` type from `@stylevista/types` instead of Saleor GraphQL types.
      </p>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border border-gray-200 rounded-xl p-4 shadow-sm">
              {product.images[0] && (
                <img 
                  src={product.images[0]} 
                  alt={product.title} 
                  className="w-full h-48 object-cover rounded-lg mb-4 bg-gray-100"
                />
              )}
              <h2 className="font-semibold text-lg line-clamp-1">{product.title}</h2>
              <p className="text-sm text-gray-500 capitalize mb-2">{product.category} • {product.source}</p>
              <p className="font-bold">{product.price} {product.currency}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
