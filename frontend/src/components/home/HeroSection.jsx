import { useState } from "react";
import {
  Search,
  ArrowRight,
  Truck,
  CheckCircle2,
  PackageSearch,
  Sparkles,
} from "lucide-react";
import { OEM_BRANDS, VEHICLE_TYPES } from "../../constants/shopConfig";

export default function HeroSection({
  totalProducts,
  onQuickSearch,
  onSelectVehicleType,
}) {
  const [query, setQuery] = useState("");

  function handleSearchSubmit(e) {
    e.preventDefault();
    onQuickSearch(query);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white"
    >
      {/* Subtle geometric accent */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-amber-500 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-blue-600 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-amber-400/30 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Commercial Automotive Parts Hub
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
            Genuine Truck, Trailer &amp; Heavy Vehicle Parts at{" "}
            <span className="text-amber-400">Workshop Prices</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Built for transport fleets, mechanics, and local garages. Search
            ready-to-dispatch inventory, build bulk quotes in seconds, or
            request hard-to-find spares with live tracking.
          </p>

          {/* Hero Quick Search */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col sm:flex-row gap-2.5 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/15 max-w-xl"
          >
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-slate-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brake drum, clutch plate, TATA, SE-BRK..."
                className="w-full rounded-xl bg-white text-slate-900 placeholder:text-slate-400 pl-10 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-3 text-sm transition cursor-pointer shrink-0"
            >
              Find Parts
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Vehicle Quick Chips */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Quick Filter by Vehicle
            </p>
            <div className="flex flex-wrap gap-2">
              {VEHICLE_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    onSelectVehicleType(type);
                    document
                      .getElementById("products")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 hover:bg-amber-500 hover:text-slate-950 border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 transition cursor-pointer"
                >
                  <Truck className="h-3.5 w-3.5" />
                  {type}
                </button>
              ))}
              <a
                href="#request-part"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900/60 hover:bg-blue-800 border border-blue-700/60 px-3 py-1.5 text-xs font-semibold text-blue-100 transition"
              >
                <PackageSearch className="h-3.5 w-3.5" />
                Request Custom Part
              </a>
            </div>
          </div>

          {/* Trust metrics */}
          <div className="grid grid-cols-3 gap-4 pt-3 border-t border-white/10 max-w-xl">
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-white">
                {totalProducts}+
              </p>
              <p className="text-xs text-slate-400">Catalogue SKUs</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-amber-400">
                Same Day
              </p>
              <p className="text-xs text-slate-400">Local Dispatch</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">
                100%
              </p>
              <p className="text-xs text-slate-400">Verified Sourcing</p>
            </div>
          </div>
        </div>

        {/* Visual Showcase Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl">
            <img
              src="/images/hero-truck-parts.jpg"
              alt="Commercial trucks and spare parts hub"
              className="w-full h-72 sm:h-88 object-cover opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                OEM &amp; Heavy-Duty Brands Supported
              </div>
              <div className="flex flex-wrap gap-1.5">
                {OEM_BRANDS.filter((b) => b !== "Universal").map((brand) => (
                  <span
                    key={brand}
                    className="rounded-md bg-white/10 backdrop-blur px-2.5 py-1 text-xs font-bold text-white"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
