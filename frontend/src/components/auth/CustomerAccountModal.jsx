import { useState } from "react";
import {
  X,
  User,
  LogOut,
  PackageSearch,
  ClipboardList,
  RefreshCw,
} from "lucide-react";
import {
  INQUIRY_STATUS_META,
  PART_REQUEST_STATUS_META,
  formatDateShort,
  formatINR,
} from "../../utils/formatters";

export default function CustomerAccountModal({
  isOpen,
  onClose,
  user,
  inquiries,
  partRequests,
  onRefresh,
  onLogout,
}) {
  const [tab, setTab] = useState("requests");
  const [refreshing, setRefreshing] = useState(false);

  if (!isOpen || !user) return null;

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="animate-slide-up bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold">{user.name}</h3>
              <p className="text-xs text-slate-300">
                {user.phone}
                {user.workshopName ? ` • ${user.workshopName}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              title="Refresh activity"
            >
              <RefreshCw
                className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              aria-label="Close account modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="px-6 pt-4 pb-3 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0 bg-slate-50">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab("requests")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                tab === "requests"
                  ? "bg-slate-900 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <PackageSearch className="h-3.5 w-3.5" />
              My Part Requests ({partRequests.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                tab === "inquiries"
                  ? "bg-slate-900 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              My Quotes &amp; Inquiries ({inquiries.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onLogout();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 px-3 py-2 text-xs font-bold cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {tab === "requests" ? (
            partRequests.length === 0 ? (
              <p className="text-center py-12 text-sm text-slate-500">
                No custom part requests yet. Submit one from &ldquo;Request
                Part&rdquo; to track availability here.
              </p>
            ) : (
              partRequests.map((req) => {
                const badge =
                  PART_REQUEST_STATUS_META[req.status] ||
                  PART_REQUEST_STATUS_META.pending;
                return (
                  <div
                    key={req._id}
                    className="rounded-2xl border border-slate-200 p-4 space-y-2 bg-slate-50/70"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono-code text-xs font-bold text-amber-700">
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
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${badge.badge}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 bg-white rounded-xl p-2.5 border border-slate-100">
                      {req.etaNote}
                      {req.quotedPrice !== null &&
                        req.quotedPrice !== undefined && (
                          <strong className="block text-emerald-700 mt-1">
                            Quoted Price: {formatINR(req.quotedPrice)}
                          </strong>
                        )}
                    </p>
                  </div>
                );
              })
            )
          ) : inquiries.length === 0 ? (
            <p className="text-center py-12 text-sm text-slate-500">
              No quotes or inquiries submitted yet.
            </p>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq._id}
                className="rounded-2xl border border-slate-200 p-4 space-y-2 bg-slate-50/70"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-amber-700">
                      {inq.inquiryType === "quote"
                        ? "Bulk Quote"
                        : "General Inquiry"}
                    </span>
                    <p className="text-xs text-slate-500">
                      {formatDateShort(inq.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold capitalize ${
                      INQUIRY_STATUS_META[inq.status || "new"]
                    }`}
                  >
                    {inq.status || "new"}
                  </span>
                </div>
                <p className="text-sm text-slate-800">{inq.requirement}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
