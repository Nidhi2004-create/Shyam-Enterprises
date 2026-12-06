import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, Wrench } from "lucide-react";
import { OEM_BRANDS, SHOP_INFO } from "../../constants/shopConfig";
import { buildWhatsAppUrl } from "../../utils/formatters";

export default function Footer({ onOpenAdmin }) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                {SHOP_INFO.name}
              </h2>
              <p className="text-xs font-semibold text-amber-400">
                {SHOP_INFO.tagline}
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-400 max-w-md leading-relaxed">
            Supplying workshops, fleet owners, and transporters with reliable
            truck, trailer, tractor, and heavy commercial vehicle spare parts at
            transparent workshop prices.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {OEM_BRANDS.filter((b) => b !== "Universal").map((brand) => (
              <span
                key={brand}
                className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="#products" className="hover:text-amber-400 transition">
                Parts Catalogue
              </a>
            </li>
            <li>
              <a href="#offers" className="hover:text-amber-400 transition">
                Bulk Deals & Offers
              </a>
            </li>
            <li>
              <a href="#request-part" className="hover:text-amber-400 transition">
                Request Unavailable Part
              </a>
            </li>
            <li>
              <a href="#track-request" className="hover:text-amber-400 transition">
                Track Part Request
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-amber-400 transition cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                Staff / Admin Portal
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Visit & Contact
          </h3>
          <a
            href={`tel:${SHOP_INFO.phoneRaw}`}
            className="flex items-start gap-2.5 hover:text-amber-400 transition"
          >
            <Phone className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
            <span>{SHOP_INFO.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${SHOP_INFO.email}`}
            className="flex items-start gap-2.5 hover:text-amber-400 transition"
          >
            <Mail className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
            <span>{SHOP_INFO.email}</span>
          </a>
          <div className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
            <span>{SHOP_INFO.address}</span>
          </div>
          <a
            href={buildWhatsAppUrl(
              "Hello Shyam Enterprises, I would like to inquire about spare parts."
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-3.5 py-2 text-xs transition"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-slate-900 py-4 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {SHOP_INFO.name}. {SHOP_INFO.gstNote}.
      </div>
    </footer>
  );
}
