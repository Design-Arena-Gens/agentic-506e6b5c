"use client";
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export function Header() {
  const { totalQuantity } = useCart();
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">ClothingCo</Link>
        <nav className="flex gap-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/cart" className="hover:text-blue-600">Cart ({totalQuantity})</Link>
        </nav>
      </div>
    </header>
  );
}
