import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import { categories } from "../data/categories";
import { products } from "../data/products";

function Home() {
  return (
    <div>
      <Hero />

      {/* Vehicle Type Section */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {[
            "Truck Parts",
            "Trailer Parts",
            "Tractor Parts",
            "Bus Parts",
            "Heavy Vehicle",
            "All Gadi Parts",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white border border-blue-100 shadow-sm rounded-lg p-4 text-center font-semibold hover:border-blue-700 hover:text-blue-800 cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-blue-700 font-semibold">Featured Products</p>
              <h2 className="text-3xl font-bold text-gray-900">
                Popular Motor Parts
              </h2>
            </div>

            <button className="hidden md:block bg-blue-800 text-white px-5 py-2 rounded-md hover:bg-blue-900">
              View All
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Shop By Category */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-6">
          <p className="text-blue-700 font-semibold">Shop By Category</p>
          <h2 className="text-3xl font-bold text-gray-900">
            Find Parts Easily
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Request Part Banner */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="bg-blue-800 text-white rounded-xl p-8 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-3xl font-bold">
              Product not available in shop?
            </h2>
            <p className="mt-3 text-blue-100">
              Send a request. Shyam Enterprises will arrange the required motor
              part and update you with expected availability time.
            </p>
          </div>

          <div className="md:text-right">
            <button className="bg-white text-blue-800 px-6 py-3 rounded-md font-bold hover:bg-gray-100">
              Request a Part
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 text-blue-950">
            Why Choose Shyam Enterprises?
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center border border-blue-100">
              <h3 className="font-bold text-xl mb-2 text-blue-900">
                Genuine Spare Parts
              </h3>
              <p className="text-gray-600">
                Quality motor parts for TATA, Ashok Leyland, BharatBenz, Eicher
                and Mahindra vehicles.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center border border-blue-100">
              <h3 className="font-bold text-xl mb-2 text-blue-900">
                Timely Delivery
              </h3>
              <p className="text-gray-600">
                If a part is not available, we can arrange it and update you.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center border border-blue-100">
              <h3 className="font-bold text-xl mb-2 text-blue-900">
                Competitive Pricing
              </h3>
              <p className="text-gray-600">
                Get fair pricing, easy billing and shop updates through
                WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;