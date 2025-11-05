"use client";
import Link from 'next/link';
import { useCart } from '../../context/CartContext';

export default function CartPage() {
  const { cartDetails, subtotal, remove, setQuantity } = useCart();

  if (cartDetails.length === 0) {
    return (
      <div className="text-center py-24">
        <h1 className="text-2xl font-semibold mb-2">Your cart is empty</h1>
        <p className="text-gray-600 mb-6">Browse our collection to add items.</p>
        <Link href="/" className="inline-block bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-[2fr,1fr] gap-8">
      <div className="bg-white rounded-lg border">
        <ul>
          {cartDetails.map(({ product, quantity, lineTotal }) => (
            <li key={product.id} className="flex gap-4 p-4 border-b last:border-b-0">
              <img src={product.image} alt={product.name} className="w-24 h-24 object-cover rounded" />
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{product.name}</h3>
                    <p className="text-sm text-gray-500">${product.price.toFixed(2)}</p>
                  </div>
                  <button onClick={() => remove(product.id)} className="text-sm text-red-600 hover:underline">Remove</button>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <label className="text-sm text-gray-600">Qty</label>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={e => setQuantity(product.id, Math.max(1, parseInt(e.target.value || '1')))}
                    className="w-20 border rounded px-2 py-1"
                  />
                </div>
              </div>
              <div className="w-24 text-right font-semibold">${lineTotal.toFixed(2)}</div>
            </li>
          ))}
        </ul>
      </div>
      <aside className="bg-white rounded-lg border p-6 h-fit">
        <h2 className="text-xl font-semibold mb-4">Order summary</h2>
        <div className="flex items-center justify-between mb-2">
          <span>Subtotal</span>
          <span className="font-semibold">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>
        <Link href="/checkout" className="block text-center bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
          Checkout
        </Link>
      </aside>
    </div>
  );
}
