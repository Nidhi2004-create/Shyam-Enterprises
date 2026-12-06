import { useState } from "react";
import {
  X,
  Trash2,
  Plus,
  Minus,
  Send,
  MessageCircle,
  ShoppingBag,
  AlertCircle,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  formatINR,
  getDiscountedPrice,
} from "../../utils/formatters";

export default function QuoteDrawer({
  isOpen,
  onClose,
  items,
  customerUser,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onSubmitQuote,
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicleInfo: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) =>
      sum + getDiscountedPrice(item.price, item.discountPercent) * item.quantity,
    0
  );

  const totalSavings = items.reduce((sum, item) => {
    const unitFinal = getDiscountedPrice(item.price, item.discountPercent);
    return sum + (Number(item.price) - unitFinal) * item.quantity;
  }, 0);

  const effectiveName = form.name || customerUser?.name || "";
  const effectivePhone = form.phone || customerUser?.phone || "";
  const effectiveVehicle =
    form.vehicleInfo || customerUser?.workshopName || "";

  function buildWhatsappSummary() {
    const lines = items.map((item, idx) => {
      const unitFinal = getDiscountedPrice(item.price, item.discountPercent);
      return `${idx + 1}. ${item.name}${
        item.partNumber ? ` (${item.partNumber})` : ""
      } x ${item.quantity} — ${formatINR(unitFinal * item.quantity)}`;
    });

    return `Hello Shyam Enterprises, please share a workshop quote for:\n\n${lines.join(
      "\n"
    )}\n\nEstimated Total: ${formatINR(subtotal)}${
      effectiveName ? `\nName: ${effectiveName}` : ""
    }${effectivePhone ? `\nPhone: ${effectivePhone}` : ""}${
      effectiveVehicle ? `\nVehicle: ${effectiveVehicle}` : ""
    }${form.notes ? `\nNotes: ${form.notes}` : ""}`;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    if (!items.length) return;
    if (!effectiveName.trim() || !effectivePhone.trim()) {
      setErrorMsg("Please enter your Name / Garage Name and Phone Number.");
      return;
    }

    setSubmitting(true);
    try {
      const requirementSummary = items
        .map((item) => `${item.name} x${item.quantity}`)
        .join(", ");

      await onSubmitQuote({
        name: effectiveName.trim(),
        phone: effectivePhone.trim(),
        vehicleInfo: effectiveVehicle.trim(),
        inquiryType: "quote",
        requirement: form.notes.trim()
          ? `${requirementSummary} | Note: ${form.notes.trim()}`
          : `Bulk Quote Request: ${requirementSummary}`,
        items: items.map((item) => ({
          productId: item._id,
          name: item.name,
          quantity: item.quantity,
          unitPrice: getDiscountedPrice(item.price, item.discountPercent),
        })),
      });

      setForm({ name: "", phone: "", vehicleInfo: "", notes: "" });
      onClearCart();
      onClose();
    } catch (error) {
      setErrorMsg(error.message || "Could not submit quote request.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-amber-400" />
            <div>
              <h3 className="text-base font-extrabold">Workshop Quote List</h3>
              <p className="text-xs text-slate-400">
                {items.length} part{items.length === 1 ? "" : "s"} selected
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-semibold text-slate-400 hover:text-rose-400 px-2 py-1 cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              aria-label="Close quote drawer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-3">
            <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <p className="font-bold text-slate-900">Your quote list is empty</p>
            <p className="text-sm text-slate-500 max-w-xs">
              Click &ldquo;+ Quote&rdquo; on any spare part in the catalogue to
              build a fast workshop or fleet quote.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex-1 flex flex-col min-h-0"
          >
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div className="space-y-3">
                {items.map((item) => {
                  const unitFinal = getDiscountedPrice(
                    item.price,
                    item.discountPercent
                  );
                  return (
                    <div
                      key={item._id}
                      className="rounded-xl border border-slate-200 p-3 flex gap-3 items-center bg-slate-50/70"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.brand} • {formatINR(unitFinal)} /{" "}
                          {item.unit || "Piece"}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item._id, item.quantity - 1)
                          }
                          className="h-7 w-7 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item._id, item.quantity + 1)
                          }
                          className="h-7 w-7 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item._id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl bg-slate-900 text-white p-4 space-y-1.5">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Estimated Workshop Total</span>
                  {totalSavings > 0 && (
                    <span className="text-emerald-400 font-semibold">
                      Saving {formatINR(totalSavings)}
                    </span>
                  )}
                </div>
                <div className="text-2xl font-extrabold text-amber-400">
                  {formatINR(subtotal)}
                </div>
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-800">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="space-y-3 pt-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Your Details for Official Quote
                </p>
                <input
                  required
                  placeholder="Your Name / Garage Name *"
                  value={effectiveName}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <input
                  required
                  placeholder="Phone / WhatsApp Number *"
                  value={effectivePhone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <input
                  placeholder="Vehicle Model / Fleet Name (optional)"
                  value={effectiveVehicle}
                  onChange={(e) =>
                    setForm({ ...form, vehicleInfo: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <textarea
                  rows={2}
                  placeholder="Delivery location or GST billing notes (optional)"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2 shrink-0">
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-60 text-white font-bold py-3 text-sm transition cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {submitting
                  ? "Submitting Quote..."
                  : "Submit Official Quote Request"}
              </button>

              <a
                href={buildWhatsAppUrl(buildWhatsappSummary())}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 text-sm transition"
              >
                <MessageCircle className="h-4 w-4" />
                Send List via WhatsApp
              </a>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
