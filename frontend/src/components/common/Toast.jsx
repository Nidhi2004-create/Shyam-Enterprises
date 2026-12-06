import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

const STYLES = {
  success: "bg-slate-900 text-white border-emerald-500/40",
  error: "bg-rose-950 text-white border-rose-500/40",
  info: "bg-slate-900 text-white border-amber-500/40",
};

const ICONS = {
  success: <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />,
  error: <AlertCircle className="h-5 w-5 text-rose-400 shrink-0" />,
  info: <Info className="h-5 w-5 text-amber-400 shrink-0" />,
};

export default function Toast({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4 sm:px-0 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto animate-slide-up flex items-start gap-3 rounded-xl border px-4 py-3 shadow-xl backdrop-blur ${
            STYLES[toast.type] || STYLES.info
          }`}
        >
          {ICONS[toast.type] || ICONS.info}
          <div className="flex-1 text-sm font-medium leading-snug space-y-1.5">
            <p>{toast.message}</p>
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction();
                  onDismiss(toast.id);
                }}
                className="inline-flex items-center rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 px-2.5 py-1 text-xs font-extrabold transition cursor-pointer"
              >
                {toast.actionLabel}
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="text-slate-400 hover:text-white transition cursor-pointer"
            aria-label="Close notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
