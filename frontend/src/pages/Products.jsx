import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

function Products() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-red-600 font-semibold">Our Products</p>
        <h1 className="text-4xl font-bold text-gray-900">
          Motor Parts Collection
        </h1>
        <p className="text-gray-600 mt-2">
          Browse common parts for trucks, trailers, tractors and commercial
          vehicles.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;