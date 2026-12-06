import { useState } from "react";
import {
  X,
  Plus,
  Minus,
  MessageCircle,
  ShieldCheck,
  Truck,
  Tag,
  PackageSearch,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  formatINR,
  getDiscountedPrice,
} from "../../utils/formatters";

const FALLBACK_IMG = "/images/brake-drum.jpg";

export default function ProductDetailModal({
  product,
  onClose,
  onAddToQuote,
  onRequestPart,
}) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const hasDiscount = Number(product.discountPercent) > 0;
  const finalPrice = getDiscountedPrice(product.price, product.discountPercent);
  const savings = Number(product.price) - finalPrice;

  const whatsappText = `Hello Shyam Enterprises, I'm interested in "${product.name}"${
    product.partNumber ? ` (${product.partNumber})` : ""
  } for ${product.brand} ${product.vehicleType}. Qty: ${quantity}. Please share availability & workshop pricing.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="animate-slide-up bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 grid md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-slate-100 min-h-64">
          <img
            src={product.imageUrl || FALLBACK_IMG}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMG;
            }}
            className="h-full w-full object-cover"
          />
          {hasDiscount && (
            <span className="absolute top-4 left-4 rounded-full bg-amber-500 text-slate-950 px-3 py-1 text-xs font-extrabold shadow">
              Save {product.discountPercent}% ({formatINR(savings)} off)
            </span>
          )}
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                  {product.category}
                </p>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                  {product.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {product.partNumber && (
              <p className="font-mono-code text-xs text-slate-500 mt-1">
                Part No: {product.partNumber}
              </p>
            )}

            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-2.5 mt-4 text-xs">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                <span className="text-slate-500 block">OEM / Brand</span>
                <strong className="text-slate-900">{product.brand}</strong>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                <span className="text-slate-500 block">Vehicle Fit</span>
                <strong className="text-slate-900">{product.vehicleType}</strong>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-slate-500 block">Warranty</span>
                  <strong className="text-slate-900">
                    {product.warranty || "Standard"}
                  </strong>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex items-center gap-2">
                <Truck className="h-4 w-4 text-amber-600 shrink-0" />
                <div>
                  <span className="text-slate-500 block">Availability</span>
                  <strong
                    className={
                      product.inStock ? "text-emerald-700" : "text-rose-700"
                    }
                  >
                    {product.inStock ? "Ready Stock" : "Arrange on Order"}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900">
                    {formatINR(finalPrice)}
                  </span>
                  {hasDiscount && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatINR(product.price)}
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-500">
                  Per {product.unit || "Piece"} • Bulk rates on 5+ units
                </span>
              </div>

              <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-3 text-sm font-bold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToQuote(product, quantity);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-bold py-3 px-4 text-sm transition cursor-pointer"
              >
                <Tag className="h-4 w-4" />
                Add to Quote ({formatINR(finalPrice * quantity)})
              </button>

              <a
                href={buildWhatsAppUrl(whatsappText)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 text-sm transition"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Inquiry
              </a>
            </div>

            {!product.inStock && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestPart(product.name);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold py-2.5 text-xs transition cursor-pointer"
              >
                <PackageSearch className="h-4 w-4" />
                Item Out of Stock — Request Sourcing with Live Tracking
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
