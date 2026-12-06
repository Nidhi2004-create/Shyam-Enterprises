import { useState } from "react";
import {
  PackageSearch,
  SearchCheck,
  CheckCircle2,
  Copy,
  Check,
  Clock,
  AlertCircle,
  MessageCircle,
} from "lucide-react";
import { OEM_BRANDS, VEHICLE_TYPES } from "../../constants/shopConfig";
import {
  PART_REQUEST_STATUS_META,
  PART_REQUEST_STEPS,
  buildWhatsAppUrl,
  formatDateShort,
  formatINR,
} from "../../utils/formatters";
import { api } from "../../api";

const RECENT_CODES_KEY = "shyam_recent_tracking_codes";

const initialRequestState = {
  customerName: "",
  phone: "",
  vehicleType: "Truck",
  brand: "TATA",
  partName: "",
  partNumber: "",
  quantity: 1,
  urgency: "standard",
  notes: "",
};

export default function PartRequestSection({
  partNameInput,
  onPartNameChange,
  customerUser,
  customerToken,
  onNotify,
}) {
  const [form, setForm] = useState(initialRequestState);
  const [submitting, setSubmitting] = useState(false);
  const [createdRequest, setCreatedRequest] = useState(null);
  const [copied, setCopied] = useState(false);

  const [trackQuery, setTrackQuery] = useState("");
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackedResults, setTrackedResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [recentCodes, setRecentCodes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(RECENT_CODES_KEY) || "[]");
    } catch {
      return [];
    }
  });

  function saveRecentCode(code) {
    const next = [code, ...recentCodes.filter((c) => c !== code)].slice(0, 4);
    setRecentCodes(next);
    try {
      localStorage.setItem(RECENT_CODES_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  const effectiveCustomerName = form.customerName || customerUser?.name || "";
  const effectivePhone = form.phone || customerUser?.phone || "";

  async function handleRequestSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await api.createPartRequest(
        {
          ...form,
          customerName: effectiveCustomerName,
          phone: effectivePhone,
          partName: partNameInput,
          quantity: Number(form.quantity || 1),
        },
        customerToken
      );
      setCreatedRequest(result);
      saveRecentCode(result.trackingCode);
      setTrackQuery(result.trackingCode);
      setTrackedResults([result]);
      setHasSearched(true);
      setForm(initialRequestState);
      onPartNameChange("");
      onNotify(
        `Part request logged! Tracking ID: ${result.trackingCode}`,
        "success"
      );
    } catch (error) {
      onNotify(error.message || "Could not submit part request.", "error");
    } finally {
      setSubmitting(false);
    }
  }

  async function runTrackLookup(valueToSearch) {
    const clean = (valueToSearch ?? trackQuery).trim();
    if (!clean) {
      onNotify("Enter a Tracking ID (e.g. SE-4821) or Phone Number.", "info");
      return;
    }

    setTrackingLoading(true);
    setHasSearched(true);
    try {
      const isCode = clean.toUpperCase().startsWith("SE-");
      const results = await api.trackPartRequests(
        isCode ? { code: clean.toUpperCase() } : { phone: clean }
      );
      setTrackedResults(results);
    } catch (error) {
      onNotify(error.message || "Could not track request.", "error");
    } finally {
      setTrackingLoading(false);
    }
  }

  function copyTrackingCode(code) {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section
      id="request-part"
      className="py-16 bg-slate-900 text-white border-y border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-8 items-start">
        {/* Request a Part Form */}
        <div className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="flex items-start gap-3 mb-6">
            <div className="h-11 w-11 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <PackageSearch className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                Special Sourcing Desk
              </p>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Part Not Listed? Request It Now
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Submit your part details to get an instant Tracking ID. Our shop
                team will source it and update expected arrival &amp; pricing.
              </p>
            </div>
          </div>

          {createdRequest && (
            <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-emerald-950">
                    Request Registered — Code:{" "}
                    <span className="font-mono-code bg-white px-2 py-0.5 rounded border border-emerald-200">
                      {createdRequest.trackingCode}
                    </span>
                  </p>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Save this code to track availability anytime.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => copyTrackingCode(createdRequest.trackingCode)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Shyam Enterprises, I just submitted part request ${createdRequest.trackingCode} for "${createdRequest.partName}" (${createdRequest.brand} ${createdRequest.vehicleType}). Please update me.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 text-xs font-bold"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Ping Desk
                </a>
              </div>
            </div>
          )}

          <form onSubmit={handleRequestSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Name / Workshop *
                </label>
                <input
                  required
                  placeholder="e.g. Rajesh Motors"
                  value={effectiveCustomerName}
                  onChange={(e) =>
                    setForm({ ...form, customerName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  required
                  placeholder="e.g. 9876543210"
                  value={effectivePhone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Part Name *
                </label>
                <input
                  required
                  placeholder="e.g. Rear Differential Crown Wheel"
                  value={partNameInput}
                  onChange={(e) => onPartNameChange(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Part Number (Optional)
                </label>
                <input
                  placeholder="e.g. 257535300105"
                  value={form.partNumber}
                  onChange={(e) =>
                    setForm({ ...form, partNumber: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Vehicle Type
                </label>
                <select
                  value={form.vehicleType}
                  onChange={(e) =>
                    setForm({ ...form, vehicleType: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {[...VEHICLE_TYPES, "Other"].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Brand
                </label>
                <select
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {OEM_BRANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Qty
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Urgency
                </label>
                <select
                  value={form.urgency}
                  onChange={(e) =>
                    setForm({ ...form, urgency: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="standard">Standard</option>
                  <option value="urgent">Urgent (Vehicle Down)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Vehicle Model / Additional Notes
              </label>
              <textarea
                rows={2}
                placeholder="e.g. TATA Prima 4028.S, BS4 — need within 24 hours"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-60 text-white font-extrabold py-3.5 text-sm transition cursor-pointer"
            >
              {submitting
                ? "Generating Tracking ID..."
                : "Submit Part Request & Get Tracking ID"}
            </button>
          </form>
        </div>

        {/* Live Request Tracker */}
        <div
          id="track-request"
          className="lg:col-span-5 bg-slate-800/70 backdrop-blur border border-slate-700 rounded-3xl p-6 sm:p-7 space-y-5"
        >
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-2xl bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center justify-center shrink-0">
              <SearchCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                Real-Time Status
              </p>
              <h3 className="text-xl font-extrabold text-white">
                Track Your Part Request
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Enter your <span className="font-mono-code">SE-XXXX</span>{" "}
                code or registered phone number.
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runTrackLookup();
            }}
            className="flex gap-2"
          >
            <input
              value={trackQuery}
              onChange={(e) => setTrackQuery(e.target.value)}
              placeholder="SE-4821 or 9078974730"
              className="flex-1 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button
              type="submit"
              disabled={trackingLoading}
              className="rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 text-sm transition cursor-pointer shrink-0"
            >
              {trackingLoading ? "Checking..." : "Track"}
            </button>
          </form>

          {recentCodes.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400">Recent:</span>
              {recentCodes.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setTrackQuery(code);
                    runTrackLookup(code);
                  }}
                  className="font-mono-code rounded-lg bg-slate-900 hover:bg-slate-700 border border-slate-700 px-2.5 py-1 text-amber-300 transition cursor-pointer"
                >
                  {code}
                </button>
              ))}
            </div>
          )}

          {/* Tracked Results */}
          <div className="space-y-3">
            {hasSearched && !trackingLoading && trackedResults.length === 0 && (
              <div className="rounded-2xl bg-slate-900/80 border border-slate-700 p-5 text-center space-y-1.5">
                <AlertCircle className="h-5 w-5 text-amber-400 mx-auto" />
                <p className="text-sm font-bold text-white">No requests found</p>
                <p className="text-xs text-slate-400">
                  Double-check your tracking code (e.g. SE-1234) or phone
                  number.
                </p>
              </div>
            )}

            {trackedResults.map((req) => {
              const statusMeta =
                PART_REQUEST_STATUS_META[req.status] ||
                PART_REQUEST_STATUS_META.pending;
              const currentStepIdx = PART_REQUEST_STEPS.findIndex(
                (s) => s.key === req.status
              );

              return (
                <div
                  key={req._id}
                  className="rounded-2xl bg-white text-slate-900 p-4 space-y-3 shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono-code text-xs font-bold text-slate-500">
                        {req.trackingCode}
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900">
                        {req.partName} (x{req.quantity})
                      </h4>
                      <p className="text-xs text-slate-500">
                        {req.brand} • {req.vehicleType} •{" "}
                        {formatDateShort(req.createdAt)}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold shrink-0 ${statusMeta.badge}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>

                  {req.status !== "unavailable" && (
                    <div className="grid grid-cols-4 gap-1.5 pt-1">
                      {PART_REQUEST_STEPS.map((step, idx) => {
                        const completed =
                          currentStepIdx >= idx && currentStepIdx !== -1;
                        return (
                          <div key={step.key} className="space-y-1">
                            <div
                              className={`h-1.5 rounded-full ${
                                completed ? "bg-emerald-500" : "bg-slate-200"
                              }`}
                            />
                            <p
                              className={`text-[10px] font-bold ${
                                completed ? "text-emerald-700" : "text-slate-400"
                              }`}
                            >
                              {step.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-slate-700">
                      <Clock className="h-3.5 w-3.5 text-amber-600" />
                      Shop Desk Update
                    </div>
                    <p className="text-slate-600">{req.etaNote}</p>
                    {req.quotedPrice !== null &&
                      req.quotedPrice !== undefined && (
                        <p className="font-bold text-emerald-700 pt-1">
                          Quoted Price: {formatINR(req.quotedPrice)}
                        </p>
                      )}
                  </div>
                </div>
              );
            })}

            {!hasSearched && (
              <div className="rounded-2xl bg-slate-900/50 border border-dashed border-slate-700 p-5 text-xs text-slate-400 space-y-2">
                <p className="font-semibold text-slate-300">
                  How Part Tracking Works:
                </p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Submit a request for any out-of-stock or special part.</li>
                  <li>Receive a unique <span className="font-mono-code text-amber-300">SE-XXXX</span> code instantly.</li>
                  <li>Watch live updates as our team sources &amp; prices it.</li>
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
