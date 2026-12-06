import { Tag, Plus, ArrowRight } from "lucide-react";
import { formatINR, getDiscountedPrice } from "../../utils/formatters";

export default function OffersSection({
  offerProducts,
  onSelectProduct,
  onAddToQuote,
}) {
  if (!offerProducts.length) return null;

  return (
    <section
      id="offers"
      className="py-12 bg-gradient-to-r from-amber-50 via-orange-50/60 to-amber-50 border-b border-amber-200/70"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-700">
              <Tag className="h-3.5 w-3.5" />
              Workshop Specials
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Active Deals &amp; Bulk Discounts
            </h2>
          </div>
          <a
            href="#products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-amber-700 transition"
          >
            Browse full catalogue
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {offerProducts.map((item) => {
            const finalPrice = getDiscountedPrice(
              item.price,
              item.discountPercent
            );
            return (
              <div
                key={item._id}
                className="group bg-white rounded-2xl border border-amber-200 p-4 shadow-sm hover:shadow-md transition flex gap-4 items-center"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="h-24 w-24 rounded-xl overflow-hidden bg-slate-100 shrink-0 cursor-pointer"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex items-center rounded-full bg-amber-500 text-slate-950 px-2.5 py-0.5 text-[11px] font-extrabold">
                      {item.discountPercent}% OFF
                    </span>
                    <span className="text-xs font-semibold text-slate-500 truncate">
                      {item.brand}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="block text-left text-sm font-bold text-slate-900 hover:text-amber-700 truncate w-full cursor-pointer"
                  >
                    {item.name}
                  </button>

                  <div className="flex items-baseline gap-2 mt-1.5">
                    <span className="text-base font-extrabold text-slate-900">
                      {formatINR(finalPrice)}
                    </span>
                    <span className="text-xs text-slate-400 line-through">
                      {formatINR(item.price)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToQuote(item, 1)}
                    className="mt-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Quote
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
