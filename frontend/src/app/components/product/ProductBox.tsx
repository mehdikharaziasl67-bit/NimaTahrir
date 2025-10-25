import React from 'react';
import { PropProduct } from '@/app/Params';

export default function ProductBox({ product }: { product: PropProduct }) {
  return (
    <div className="border rounded-lg p-3 shadow-sm bg-white">
      <div className="h-40 w-full mb-2 bg-gray-100 flex items-center justify-center overflow-hidden">
        {product.image ? (
          // if image is full url or storage path
          <img src={product.image} alt={product.title || 'product'} className="object-cover h-full w-full" />
        ) : (
          <div className="text-gray-400">No image</div>
        )}
      </div>
      <h3 className="text-sm font-medium">{product.title}</h3>
      <p className="text-xs text-gray-500 truncate">{product.description}</p>
      <div className="mt-2 flex items-center justify-between">
        <div className="text-sm font-semibold">{product.price} تومان</div>
        <div className="text-xs text-gray-500">{product.timeinput}</div>
      </div>
    </div>
  );
}
