import ProductGrid from '../components/ProductGrid';
import { products } from '../data/products';

export default function HomePage() {
  const featured = products.slice(0, 8);
  return (
    <div className="space-y-10">
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-10">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Find your new favorite fit</h1>
        <p className="text-lg md:text-xl opacity-90">Quality clothing for every day, every season.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured products</h2>
        <ProductGrid products={featured} />
      </section>
    </div>
  );
}
