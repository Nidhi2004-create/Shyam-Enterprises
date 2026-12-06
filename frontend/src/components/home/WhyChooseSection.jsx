import { ShieldCheck, Clock, IndianRupee, MessageSquareText } from "lucide-react";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Genuine & OEM-Grade Parts",
    description:
      "Tested components for TATA, Ashok Leyland, BharatBenz, Eicher, and Mahindra heavy vehicles.",
  },
  {
    icon: Clock,
    title: "Fast Sourcing & Live Tracking",
    description:
      "Need an out-of-stock item? Submit a part request and track sourcing status live with your tracking code.",
  },
  {
    icon: IndianRupee,
    title: "Transparent Workshop Pricing",
    description:
      "Fair per-unit rates, bulk workshop discounts, and clear GST invoicing for garages and fleets.",
  },
  {
    icon: MessageSquareText,
    title: "Direct WhatsApp Parts Desk",
    description:
      "Send your quote list or part number directly to our counter team for rapid confirmation.",
  },
];

export default function WhyChooseSection() {
  return (
    <section id="about-us" className="py-14 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Why Workshops Trust Us
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Built to Keep Commercial Fleets Moving
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 hover:border-amber-400 hover:bg-white hover:shadow-md transition"
              >
                <div className="h-11 w-11 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
