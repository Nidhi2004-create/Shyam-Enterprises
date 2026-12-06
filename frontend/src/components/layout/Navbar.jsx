import { useState } from "react";
import {
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  ShoppingBag,
  ShieldCheck,
  Menu,
  X,
  Wrench,
  User,
  LogIn,
} from "lucide-react";
import { SHOP_INFO } from "../../constants/shopConfig";
import { buildWhatsAppUrl } from "../../utils/formatters";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Catalogue", href: "#products" },
  { label: "Offers", href: "#offers" },
  { label: "Request Part", href: "#request-part" },
  { label: "Track Request", href: "#track-request" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({
  quoteCount,
  onOpenQuote,
  customerUser,
  onOpenAuth,
  onOpenCustomerAccount,
  isAdminOpen,
  onToggleAdmin,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
    if (isAdminOpen) onToggleAdmin(false);
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Top Info Bar */}
      <div className="bg-slate-950 text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${SHOP_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 text-white font-semibold hover:text-amber-400 transition"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              {SHOP_INFO.phoneDisplay}
            </a>
            <span className="hidden md:flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              {SHOP_INFO.address}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-emerald-400" />
              {SHOP_INFO.hours}
            </span>
            <a
              href={buildWhatsAppUrl(
                "Hello Shyam Enterprises, I need help finding a commercial spare part."
              )}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 font-semibold hover:text-emerald-300 transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={() => isAdminOpen && onToggleAdmin(false)}
            className="flex items-center gap-3 group"
          >
            <div className="h-10 w-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shadow-sm group-hover:bg-amber-500 group-hover:text-slate-950 transition">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                {SHOP_INFO.name}
              </span>
              <span className="block text-[11px] font-semibold text-amber-600 mt-1">
                {SHOP_INFO.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleLinkClick}
                className="text-sm font-semibold text-slate-600 hover:text-slate-950 transition"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {!isAdminOpen && (
              <button
                type="button"
                onClick={onOpenQuote}
                className="relative inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-800 hover:border-amber-500 hover:bg-amber-50/50 transition cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4 text-amber-600" />
                <span className="hidden sm:inline">Quote List</span>
                {quoteCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold">
                    {quoteCount}
                  </span>
                )}
              </button>
            )}

            {!isAdminOpen &&
              (customerUser ? (
                <button
                  type="button"
                  onClick={onOpenCustomerAccount}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 px-3 py-2 text-sm font-bold text-slate-900 transition cursor-pointer"
                >
                  <User className="h-4 w-4 text-amber-600" />
                  <span className="hidden sm:inline">
                    {customerUser.name.split(" ")[0]}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenAuth("customer")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 transition cursor-pointer"
                >
                  <LogIn className="h-4 w-4 text-slate-600" />
                  <span className="hidden sm:inline">Login</span>
                </button>
              ))}

            <button
              type="button"
              onClick={() => onToggleAdmin(!isAdminOpen)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition cursor-pointer ${
                isAdminOpen
                  ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{isAdminOpen ? "Storefront" : "Admin"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleLinkClick}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
