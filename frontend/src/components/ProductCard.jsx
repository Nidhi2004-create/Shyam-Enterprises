function ProductCard({ product }) {
  return (
    <div className="bg-white border border-blue-100 rounded-lg shadow-sm hover:shadow-lg transition overflow-hidden">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-44 object-cover"
        />

        <span
          className={`absolute top-3 left-3 text-xs px-3 py-1 rounded-full font-semibold ${
            product.availability === "In Stock"
              ? "bg-blue-100 text-blue-800"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {product.availability}
        </span>
      </div>

      <div className="p-4">
        <p className="text-sm text-blue-700 font-semibold">
          {product.category}
        </p>

        <h3 className="text-lg font-bold text-gray-900 mt-1">
          {product.name}
        </h3>

        <p className="text-sm text-gray-600 mt-1">
          Vehicle: {product.vehicleType}
        </p>

        <p className="text-sm text-gray-600">Brand: {product.brand}</p>

        <div className="flex justify-between items-center mt-4">
          <span className="font-bold text-blue-900">{product.price}</span>

          <button className="bg-blue-800 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-900">
            Request
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;