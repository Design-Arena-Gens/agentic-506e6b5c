"use client";
import { useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { products } from '../../../data/products';
import { useCart } from '../../../context/CartContext';

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const product = useMemo(() => products.find(p => p.slug === params.slug), [params.slug]);
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) {
    return <div>Product not found.</div>;
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <img src={product.image} alt={product.name} className="w-full rounded-lg object-cover max-h-[520px]" />
      </div>
      <div>
        <h1 className="text-3xl font-semibold mb-2">{product.name}</h1>
        <p className="text-gray-500 mb-6">{product.description}</p>
        <div className="text-2xl font-bold mb-6">${product.price.toFixed(2)}</div>
        <div className="flex items-center gap-4 mb-6">
          <label className="text-sm text-gray-600">Qty</label>
          <input type="number" min={1} value={qty} onChange={e => setQty(parseInt(e.target.value || '1'))} className="w-20 border rounded px-3 py-2" />
          <button onClick={() => add(product.id, qty)} className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
            Add to Cart
          </button>
        </div>
        <ul className="text-sm text-gray-600 list-disc pl-6 space-y-1">
          <li>Free shipping over $50</li>
          <li>30-day returns</li>
          <li>Secure checkout</li>
        </ul>
      </div>
    </div>
  );
}
