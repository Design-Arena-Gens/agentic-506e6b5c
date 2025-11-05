import Link from 'next/link';
import { Product } from '../data/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
      <Link href={`/products/${product.slug}`}>
        <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.slug}`} className="block font-medium mb-1">
          {product.name}
        </Link>
        <p className="text-sm text-gray-500 mb-2">{product.category}</p>
        <div className="flex items-center justify-between">
          <span className="font-semibold">${product.price.toFixed(2)}</span>
          <Link href={`/products/${product.slug}`} className="text-blue-600 hover:underline text-sm">View</Link>
        </div>
      </div>
    </div>
  );
}
