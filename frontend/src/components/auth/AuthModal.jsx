import { useState } from "react";
import { X, User, ShieldCheck, AlertCircle, LogIn, UserPlus } from "lucide-react";
import { api } from "../../api";

export default function AuthModal({
  isOpen,
  initialRole = "customer",
  onClose,
  onCustomerAuthSuccess,
  onAdminAuthSuccess,
  onNotify,
}) {
  const [role, setRole] = useState(initialRole);
  const [customerMode, setCustomerMode] = useState("login"); // "login" | "register"
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [customerLogin, setCustomerLogin] = useState({
    identifier: "",
    password: "",
  });

  const [customerRegister, setCustomerRegister] = useState({
    name: "",
    phone: "",
    workshopName: "",
    email: "",
    password: "",
  });

  const [adminCreds, setAdminCreds] = useState({
    username: "",
    password: "",
  });

  if (!isOpen) return null;

  async function handleCustomerLogin(e) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const data = await api.loginCustomer(customerLogin);
      onCustomerAuthSuccess(data);
      onNotify(`Welcome back, ${data.user.name}!`, "success");
      onClose();
    } catch (error) {
      setErrorMsg(error.message || "Could not sign in.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCustomerRegister(e) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const data = await api.registerCustomer(customerRegister);
      onCustomerAuthSuccess(data);
      onNotify(`Account created! Welcome, ${data.user.name}.`, "success");
      onClose();
    } catch (error) {
      setErrorMsg(error.message || "Could not register account.");
    } finally {
      setLoading(false);
    }
  }

  async function handleAdminLogin(e) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const result = await api.adminLogin(adminCreds);
      setAdminCreds({ username: "", password: "" });
      await onAdminAuthSuccess(result.token);
      onNotify("Signed in as Admin.", "success");
      onClose();
    } catch (error) {
      setErrorMsg(error.message || "Invalid admin credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="animate-slide-up bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold">Shyam Enterprises Portal</h3>
            <p className="text-xs text-slate-400">
              Sign in as a Customer / Workshop or Shop Admin
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            aria-label="Close login modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Role Switcher */}
        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => {
                setRole("customer");
                setErrorMsg("");
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition cursor-pointer ${
                role === "customer"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <User className="h-4 w-4 text-amber-600" />
              Customer
            </button>
            <button
              type="button"
              onClick={() => {
                setRole("admin");
                setErrorMsg("");
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition cursor-pointer ${
                role === "admin"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <ShieldCheck className="h-4 w-4 text-amber-400" />
              Admin
            </button>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {role === "customer" ? (
            <>
              {/* Sign In vs Create Account */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setCustomerMode("login");
                    setErrorMsg("");
                  }}
                  className={`inline-flex items-center gap-1.5 pb-1 border-b-2 transition cursor-pointer ${
                    customerMode === "login"
                      ? "border-amber-500 text-slate-900"
                      : "border-transparent text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Existing Customer Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCustomerMode("register");
                    setErrorMsg("");
                  }}
                  className={`inline-flex items-center gap-1.5 pb-1 border-b-2 transition cursor-pointer ${
                    customerMode === "register"
                      ? "border-amber-500 text-slate-900"
                      : "border-transparent text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Create Account
                </button>
              </div>

              {customerMode === "login" ? (
                <form onSubmit={handleCustomerLogin} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number or Email *
                    </label>
                    <input
                      required
                      placeholder="e.g. 9876543210"
                      value={customerLogin.identifier}
                      onChange={(e) =>
                        setCustomerLogin({
                          ...customerLogin,
                          identifier: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Password *
                    </label>
                    <input
                      required
                      type="password"
                      placeholder="Enter password"
                      value={customerLogin.password}
                      onChange={(e) =>
                        setCustomerLogin({
                          ...customerLogin,
                          password: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-60 text-white font-bold py-3 text-sm transition cursor-pointer"
                  >
                    {loading ? "Signing in..." : "Sign In as Customer"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleCustomerRegister} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        placeholder="Rajesh Kumar"
                        value={customerRegister.name}
                        onChange={(e) =>
                          setCustomerRegister({
                            ...customerRegister,
                            name: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Phone *
                      </label>
                      <input
                        required
                        placeholder="9876543210"
                        value={customerRegister.phone}
                        onChange={(e) =>
                          setCustomerRegister({
                            ...customerRegister,
                            phone: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Workshop / Fleet Name (Optional)
                    </label>
                    <input
                      placeholder="e.g. Maa Sharda Transport"
                      value={customerRegister.workshopName}
                      onChange={(e) =>
                        setCustomerRegister({
                          ...customerRegister,
                          workshopName: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="rajesh@example.com"
                      value={customerRegister.email}
                      onChange={(e) =>
                        setCustomerRegister({
                          ...customerRegister,
                          email: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Password (min 6 chars) *
                    </label>
                    <input
                      required
                      minLength={6}
                      type="password"
                      placeholder="Create a password"
                      value={customerRegister.password}
                      onChange={(e) =>
                        setCustomerRegister({
                          ...customerRegister,
                          password: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-extrabold py-3 text-sm transition cursor-pointer"
                  >
                    {loading ? "Creating Account..." : "Create Customer Account"}
                  </button>
                </form>
              )}
            </>
          ) : (
            <form onSubmit={handleAdminLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admin Username *
                </label>
                <input
                  required
                  placeholder="Enter admin username"
                  value={adminCreds.username}
                  onChange={(e) =>
                    setAdminCreds({ ...adminCreds, username: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admin Password *
                </label>
                <input
                  required
                  type="password"
                  placeholder="Enter admin password"
                  value={adminCreds.password}
                  onChange={(e) =>
                    setAdminCreds({ ...adminCreds, password: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-60 text-white font-bold py-3 text-sm transition cursor-pointer"
              >
                {loading ? "Verifying..." : "Sign In to Admin Console"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
