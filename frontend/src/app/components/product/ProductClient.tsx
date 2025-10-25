'use client';

import { PropProduct } from '@/app/Params';
import Image from 'next/image';

interface ProductClientProps {
  product: PropProduct;
}

export default function ProductClient({ product }: ProductClientProps) {
  return (
    <div>
      <h1>{product.title}</h1>
      <Image
        src={product.image_url}
        alt={product.title}
        width={400}
        height={300}
        style={{ objectFit: 'cover' }}
      />
      <p>{product.description}</p>
      <p>قیمت: {product.price.toLocaleString()} تومان</p>
      {product.discount && <p>تخفیف: {product.discount}%</p>}
    </div>
  );
}
