import { useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  Plus,
  Eye,
  PackageX,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { formatINR, getDiscountedPrice } from "../../utils/formatters";
import { OEM_BRANDS, VEHICLE_TYPES } from "../../constants/shopConfig";

const FALLBACK_IMG = "/images/brake-drum.jpg";

export default function ProductsSection({
  products,
  loading,
  isFallbackMode,
  filters,
  setFilters,
  onSelectProduct,
  onAddToQuote,
  onRequestPartPrefill,
}) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category))).filter(
      Boolean
    );
    return ["All", ...unique];
  }, [products]);

  const brands = useMemo(() => {
    const unique = Array.from(
      new Set([...OEM_BRANDS, ...products.map((p) => p.brand)])
    ).filter(Boolean);
    return ["All", ...unique];
  }, [products]);

  const vehicles = useMemo(() => {
    const unique = Array.from(
      new Set([...VEHICLE_TYPES, ...products.map((p) => p.vehicleType)])
    ).filter(Boolean);
    return ["All", ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const list = products.filter((item) => {
      if (filters.category !== "All" && item.category !== filters.category)
        return false;
      if (
        filters.vehicleType !== "All" &&
        item.vehicleType !== filters.vehicleType
      )
        return false;
      if (filters.brand !== "All" && item.brand !== filters.brand) return false;
      if (filters.inStockOnly && !item.inStock) return false;

      if (q) {
        const haystack = [
          item.name,
          item.description,
          item.category,
          item.brand,
          item.vehicleType,
          item.partNumber,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (filters.sortBy === "price-asc") {
      return [...list].sort(
        (a, b) =>
          getDiscountedPrice(a.price, a.discountPercent) -
          getDiscountedPrice(b.price, b.discountPercent)
      );
    }
    if (filters.sortBy === "price-desc") {
      return [...list].sort(
        (a, b) =>
          getDiscountedPrice(b.price, b.discountPercent) -
          getDiscountedPrice(a.price, a.discountPercent)
      );
    }
    if (filters.sortBy === "discount") {
      return [...list].sort(
        (a, b) => Number(b.discountPercent || 0) - Number(a.discountPercent || 0)
      );
    }

    return list;
  }, [products, filters]);

  const hasActiveFilters =
    filters.search ||
    filters.category !== "All" ||
    filters.vehicleType !== "All" ||
    filters.brand !== "All" ||
    filters.inStockOnly ||
    filters.sortBy !== "featured";

  function resetFilters() {
    setFilters({
      search: "",
      category: "All",
      vehicleType: "All",
      brand: "All",
      inStockOnly: false,
      sortBy: "featured",
    });
  }

  return (
    <section id="products" className="py-14 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Live Parts Inventory
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Commercial Spare Parts Catalogue
            </h2>
          </div>

          <div className="text-sm text-slate-600 font-medium">
            Showing{" "}
            <span className="font-bold text-slate-900">
              {filteredProducts.length}
            </span>{" "}
            of {products.length} items
          </div>
        </div>

        {isFallbackMode && (
          <div className="flex items-center gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <span>
              Backend API is currently unreachable — displaying sample catalog
              items. Start the backend server to load live database inventory
              and submit requests.
            </span>
          </div>
        )}

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, search: e.target.value }))
                }
                placeholder="Search part name, part #, brand, or vehicle..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={filters.vehicleType}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    vehicleType: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                aria-label="Filter by vehicle type"
              >
                {vehicles.map((v) => (
                  <option key={v} value={v}>
                    {v === "All" ? "All Vehicles" : v}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={filters.brand}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, brand: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                aria-label="Filter by brand"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b === "All" ? "All Brands" : b}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-slate-400 shrink-0 hidden sm:block" />
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sortBy: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>

          {/* Category Chips & Stock Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = filters.category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, category: cat }))
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                      active
                        ? "bg-slate-900 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      inStockOnly: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded accent-amber-500"
                />
                In Stock Only
              </label>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-900 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-4 animate-pulse space-y-4"
              >
                <div className="h-48 rounded-xl bg-slate-200" />
                <div className="h-4 w-1/3 bg-slate-200 rounded" />
                <div className="h-5 w-3/4 bg-slate-200 rounded" />
                <div className="h-10 bg-slate-200 rounded-xl" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center">
              <PackageX className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                No matching parts in current catalogue
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Can&apos;t find the exact part you need? Send a custom part
                request and our counter desk will source it for you.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Clear Filters
              </button>
              <button
                type="button"
                onClick={() => onRequestPartPrefill(filters.search)}
                className="rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 cursor-pointer"
              >
                Request &ldquo;{filters.search || "This Part"}&rdquo;
              </button>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const hasDiscount = Number(product.discountPercent) > 0;
              const finalPrice = getDiscountedPrice(
                product.price,
                product.discountPercent
              );

              return (
                <article
                  key={product._id}
                  className="group bg-white rounded-2xl border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col"
                >
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <img
                      src={product.imageUrl || FALLBACK_IMG}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMG;
                      }}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                    />

                    {/* Top badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold backdrop-blur-md ${
                          product.inStock
                            ? "bg-emerald-950/80 text-emerald-300"
                            : "bg-rose-950/80 text-rose-200"
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {product.inStock ? "In Stock" : "On Order"}
                      </span>

                      {hasDiscount && (
                        <span className="rounded-full bg-amber-500 text-slate-950 px-2.5 py-1 text-[11px] font-extrabold shadow">
                          {product.discountPercent}% OFF
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-amber-700 uppercase tracking-wide">
                        {product.category}
                      </span>
                      {product.partNumber && (
                        <span className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {product.partNumber}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 mt-2 line-clamp-1">
                      {product.name}
                    </h3>

                    <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 flex-1">
                      {product.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                        {product.brand}
                      </span>
                      <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800">
                        {product.vehicleType}
                      </span>
                      {product.warranty && (
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                          {product.warranty}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-extrabold text-slate-900">
                            {formatINR(finalPrice)}
                          </span>
                          {hasDiscount && (
                            <span className="text-xs text-slate-400 line-through">
                              {formatINR(product.price)}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-500">
                          per {product.unit || "Piece"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 hover:border-slate-400 px-3 py-2 text-xs font-bold text-slate-700 transition cursor-pointer"
                          title="View full specifications"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToQuote(product, 1)}
                          className="inline-flex items-center gap-1 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white px-3.5 py-2 text-xs font-bold transition cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Quote
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
