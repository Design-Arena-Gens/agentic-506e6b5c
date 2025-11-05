"use client";
import { useCart } from '../../context/CartContext';
import { FormEvent, useState } from 'react';

export default function CheckoutPage() {
  const { cartDetails, subtotal, clear } = useCart();
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const placeOrder = (e: FormEvent) => {
    e.preventDefault();
    const id = 'ORD-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    setOrderId(id);
    setPlaced(true);
    clear();
  };

  if (cartDetails.length === 0 && !placed) {
    return <div>Your cart is empty.</div>;
  }

  if (placed) {
    return (
      <div className="max-w-xl mx-auto bg-white border rounded-lg p-8 text-center">
        <h1 className="text-2xl font-semibold mb-2">Thank you!</h1>
        <p className="text-gray-600 mb-4">Your order has been placed.</p>
        <div className="font-mono text-lg mb-6">Order ID: {orderId}</div>
        <a href="/" className="text-blue-600 hover:underline">Continue shopping</a>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-[2fr,1fr] gap-8">
      <form onSubmit={placeOrder} className="bg-white rounded-lg border p-6 space-y-4">
        <h1 className="text-xl font-semibold">Shipping information</h1>
        <div className="grid sm:grid-cols-2 gap-4">
          <input required placeholder="First name" className="border rounded px-3 py-2" />
          <input required placeholder="Last name" className="border rounded px-3 py-2" />
        </div>
        <input required type="email" placeholder="Email" className="border rounded px-3 py-2 w-full" />
        <input required placeholder="Address" className="border rounded px-3 py-2 w-full" />
        <div className="grid sm:grid-cols-2 gap-4">
          <input required placeholder="City" className="border rounded px-3 py-2" />
          <input required placeholder="Postal code" className="border rounded px-3 py-2" />
        </div>
        <h2 className="text-lg font-semibold pt-4">Payment</h2>
        <input required placeholder="Card number" className="border rounded px-3 py-2 w-full" />
        <div className="grid sm:grid-cols-2 gap-4">
          <input required placeholder="Expiry (MM/YY)" className="border rounded px-3 py-2" />
          <input required placeholder="CVC" className="border rounded px-3 py-2" />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">Place order</button>
      </form>
      <aside className="bg-white rounded-lg border p-6 h-fit">
        <h2 className="text-xl font-semibold mb-4">Order summary</h2>
        <ul className="space-y-2 mb-4">
          {cartDetails.map(({ product, quantity, lineTotal }) => (
            <li key={product.id} className="flex justify-between text-sm">
              <span>{product.name} ? {quantity}</span>
              <span className="font-medium">${lineTotal.toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between">
          <span>Total</span>
          <span className="font-semibold">${subtotal.toFixed(2)}</span>
        </div>
      </aside>
    </div>
  );
}
