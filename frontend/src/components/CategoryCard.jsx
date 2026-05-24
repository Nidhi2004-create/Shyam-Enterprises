function CategoryCard({ category }) {
  return (
    <div className="bg-white border border-blue-100 rounded-lg p-5 text-center shadow-sm hover:shadow-md hover:border-blue-700 transition cursor-pointer">
      <div className="w-14 h-14 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
        {category.name.charAt(0)}
      </div>

      <h3 className="font-semibold text-gray-800">{category.name}</h3>
      <p className="text-sm text-gray-500 mt-1">{category.count}</p>
    </div>
  );
}

export default CategoryCard;