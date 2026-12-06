import { SHOP_INFO } from "../constants/shopConfig";

export function formatINR(amount) {
  const numeric = Number(amount || 0);
  return `₹${numeric.toLocaleString("en-IN")}`;
}

export function getDiscountedPrice(price, discountPercent) {
  const base = Number(price || 0);
  const discount = Number(discountPercent || 0);
  if (discount <= 0) return base;
  return Math.round(base * (1 - discount / 100));
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatDateShort(isoString) {
  if (!isoString) return "";
  return new Date(isoString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export const PART_REQUEST_STEPS = [
  { key: "pending", label: "Received" },
  { key: "sourcing", label: "Sourcing" },
  { key: "available", label: "Ready" },
  { key: "dispatched", label: "Dispatched" },
];

export const PART_REQUEST_STATUS_META = {
  pending: {
    label: "Pending Review",
    badge: "bg-amber-100 text-amber-800 border-amber-200",
  },
  sourcing: {
    label: "Sourcing Part",
    badge: "bg-blue-100 text-blue-800 border-blue-200",
  },
  available: {
    label: "Ready at Shop",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  dispatched: {
    label: "Dispatched / Picked Up",
    badge: "bg-slate-800 text-white border-slate-800",
  },
  unavailable: {
    label: "Currently Unavailable",
    badge: "bg-rose-100 text-rose-800 border-rose-200",
  },
};

export const INQUIRY_STATUS_META = {
  new: "bg-amber-100 text-amber-800 border-amber-200",
  contacted: "bg-blue-100 text-blue-800 border-blue-200",
  quoted: "bg-purple-100 text-purple-800 border-purple-200",
  closed: "bg-emerald-100 text-emerald-800 border-emerald-200",
};
