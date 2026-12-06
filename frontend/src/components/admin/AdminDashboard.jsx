import { useMemo, useState } from "react";
import {
  ShieldCheck,
  LogOut,
  ArrowLeft,
  RefreshCw,
  Plus,
  Pencil,
  Trash2,
  Package,
  AlertTriangle,
  ClipboardList,
  MessageSquare,
  Search,
  Check,
  X,
} from "lucide-react";
import { api } from "../../api";
import {
  OEM_BRANDS,
  PART_CATEGORIES,
  VEHICLE_TYPES,
} from "../../constants/shopConfig";
import {
  INQUIRY_STATUS_META,
  PART_REQUEST_STATUS_META,
  formatDateShort,
  formatINR,
  getDiscountedPrice,
} from "../../utils/formatters";

const EMPTY_PRODUCT = {
  name: "",
  category: "Brake Parts",
  description: "",
  price: "",
  imageUrl: "",
  brand: "TATA",
  vehicleType: "Truck",
  partNumber: "",
  warranty: "6 Months",
  unit: "Piece",
  inStock: true,
  discountPercent: 0,
};

export default function AdminDashboard({
  token,
  products,
  inquiries,
  chats,
  partRequests,
  onLoginSuccess,
  onLogout,
  onRefreshAll,
  onBackToStore,
  onNotify,
}) {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [loggingIn, setLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState("inventory");
  const [inventorySearch, setInventorySearch] = useState("");
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [savingProduct, setSavingProduct] = useState(false);

  // Local edits for part requests and chat replies
  const [requestEdits, setRequestEdits] = useState({});
  const [chatReplies, setChatReplies] = useState({});

  const stats = useMemo(() => {
    const outOfStock = products.filter((p) => !p.inStock).length;
    const activeRequests = partRequests.filter(
      (r) => r.status === "pending" || r.status === "sourcing"
    ).length;
    const openInquiries = inquiries.filter((i) => i.status === "new").length;

    return {
      totalProducts: products.length,
      outOfStock,
      activeRequests,
      openInquiries,
    };
  }, [products, partRequests, inquiries]);

  const filteredProducts = useMemo(() => {
    const q = inventorySearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      [p.name, p.category, p.brand, p.vehicleType, p.partNumber]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [products, inventorySearch]);

  async function handleLogin(e) {
    e.preventDefault();
    setLoggingIn(true);
    try {
      const result = await api.adminLogin(credentials);
      setCredentials({ username: "", password: "" });
      await onLoginSuccess(result.token);
      onNotify("Signed in to Admin Console.", "success");
    } catch (error) {
      onNotify(error.message || "Invalid admin credentials.", "error");
    } finally {
      setLoggingIn(false);
    }
  }

  function openNewProduct() {
    setEditingId("");
    setProductForm(EMPTY_PRODUCT);
    setShowProductForm(true);
  }

  function openEditProduct(product) {
    setEditingId(product._id);
    setProductForm({
      name: product.name || "",
      category: product.category || "Brake Parts",
      description: product.description || "",
      price: product.price ?? "",
      imageUrl: product.imageUrl || "",
      brand: product.brand || "TATA",
      vehicleType: product.vehicleType || "Truck",
      partNumber: product.partNumber || "",
      warranty: product.warranty || "6 Months",
      unit: product.unit || "Piece",
      inStock: Boolean(product.inStock),
      discountPercent: product.discountPercent ?? 0,
    });
    setShowProductForm(true);
  }

  async function handleProductSubmit(e) {
    e.preventDefault();
    setSavingProduct(true);
    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        discountPercent: Number(productForm.discountPercent || 0),
      };

      if (editingId) {
        await api.updateProduct(editingId, payload, token);
        onNotify("Product updated.", "success");
      } else {
        await api.createProduct(payload, token);
        onNotify("New product added to catalogue.", "success");
      }

      setShowProductForm(false);
      setEditingId("");
      setProductForm(EMPTY_PRODUCT);
      await onRefreshAll();
    } catch (error) {
      onNotify(error.message || "Could not save product.", "error");
    } finally {
      setSavingProduct(false);
    }
  }

  async function handleQuickStockToggle(product) {
    try {
      await api.updateProduct(
        product._id,
        { inStock: !product.inStock },
        token
      );
      await onRefreshAll();
      onNotify(
        `${product.name} marked ${!product.inStock ? "In Stock" : "Out of Stock"}.`,
        "info"
      );
    } catch (error) {
      onNotify(error.message || "Could not update stock.", "error");
    }
  }

  async function handleDeleteProduct(product) {
    if (!window.confirm(`Delete "${product.name}" from catalogue?`)) return;
    try {
      await api.deleteProduct(product._id, token);
      await onRefreshAll();
      onNotify("Product deleted.", "success");
    } catch (error) {
      onNotify(error.message || "Could not delete product.", "error");
    }
  }

  async function handleSavePartRequest(req) {
    const draft = requestEdits[req._id] || {};
    const payload = {
      status: draft.status ?? req.status,
      etaNote: draft.etaNote ?? req.etaNote,
      quotedPrice:
        draft.quotedPrice !== undefined ? draft.quotedPrice : req.quotedPrice,
    };

    try {
      await api.updatePartRequest(req._id, payload, token);
      await onRefreshAll();
      onNotify(`Updated ${req.trackingCode} status.`, "success");
    } catch (error) {
      onNotify(error.message || "Failed to update part request.", "error");
    }
  }

  async function handleInquiryStatus(id, status) {
    try {
      await api.updateInquiryStatus(id, status, token);
      await onRefreshAll();
      onNotify("Inquiry status updated.", "success");
    } catch (error) {
      onNotify(error.message || "Failed to update inquiry.", "error");
    }
  }

  async function handleSaveChatReply(chat) {
    const reply = chatReplies[chat._id] ?? chat.adminReply ?? "";
    try {
      await api.replyChatMessage(chat._id, reply, token);
      await onRefreshAll();
      onNotify("Shop note saved.", "success");
    } catch (error) {
      onNotify(error.message || "Could not save reply.", "error");
    }
  }

  if (!token) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-slate-100">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-7 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="h-12 w-12 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Storefront
            </button>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Admin Console Login
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Sign in to manage spare parts inventory, inquiries, and live part
              request tracking.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Username
              </label>
              <input
                required
                placeholder="Enter admin username"
                value={credentials.username}
                onChange={(e) =>
                  setCredentials({ ...credentials, username: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Password
              </label>
              <input
                required
                type="password"
                placeholder="Enter admin password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-60 text-white font-bold py-3 text-sm transition cursor-pointer"
            >
              {loggingIn ? "Signing in..." : "Sign In to Console"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        {/* Console Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-3.5">
            <div className="h-12 w-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold">
                Shyam Enterprises — Admin Console
              </h1>
              <p className="text-xs text-slate-400">
                Manage catalogue stock, part requests, bulk quotes &amp; desk
                messages
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onRefreshAll}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 px-3.5 py-2 text-xs font-bold text-slate-200 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 px-3.5 py-2 text-xs font-bold text-slate-200 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Storefront
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Total SKUs</span>
              <Package className="h-4 w-4 text-slate-700" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">
              {stats.totalProducts}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Out of Stock</span>
              <AlertTriangle className="h-4 w-4 text-rose-500" />
            </div>
            <p className="text-2xl font-extrabold text-rose-600 mt-2">
              {stats.outOfStock}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Active Part Requests</span>
              <ClipboardList className="h-4 w-4 text-amber-600" />
            </div>
            <p className="text-2xl font-extrabold text-amber-600 mt-2">
              {stats.activeRequests}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>New Inquiries</span>
              <MessageSquare className="h-4 w-4 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-blue-700 mt-2">
              {stats.openInquiries}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "inventory", label: `Inventory (${products.length})` },
            {
              id: "requests",
              label: `Part Requests (${partRequests.length})`,
            },
            { id: "inquiries", label: `Inquiries & Quotes (${inquiries.length})` },
            { id: "chats", label: `Desk Messages (${chats.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
                activeTab === tab.id
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: INVENTORY */}
        {activeTab === "inventory" && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={inventorySearch}
                  onChange={(e) => setInventorySearch(e.target.value)}
                  placeholder="Search inventory by name, part #, brand..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <button
                type="button"
                onClick={openNewProduct}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-4 py-2.5 text-sm transition cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add New Part
              </button>
            </div>

            {showProductForm && (
              <form
                onSubmit={handleProductSubmit}
                className="bg-white rounded-3xl border border-amber-300 p-6 shadow-md space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {editingId ? "Edit Spare Part" : "Add New Spare Part"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowProductForm(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <input
                    required
                    placeholder="Product Name *"
                    value={productForm.name}
                    onChange={(e) =>
                      setProductForm({ ...productForm, name: e.target.value })
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />

                  <select
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        category: e.target.value,
                      })
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  >
                    {PART_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>

                  <select
                    value={productForm.brand}
                    onChange={(e) =>
                      setProductForm({ ...productForm, brand: e.target.value })
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  >
                    {OEM_BRANDS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>

                  <select
                    value={productForm.vehicleType}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        vehicleType: e.target.value,
                      })
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  >
                    {VEHICLE_TYPES.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>

                  <input
                    placeholder="Part Number (e.g. SE-BRK-401)"
                    value={productForm.partNumber}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        partNumber: e.target.value,
                      })
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />

                  <input
                    type="number"
                    min="0"
                    required
                    placeholder="Price (INR) *"
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm({ ...productForm, price: e.target.value })
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />

                  <input
                    type="number"
                    min="0"
                    max="90"
                    placeholder="Discount %"
                    value={productForm.discountPercent}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        discountPercent: e.target.value,
                      })
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />

                  <input
                    placeholder="Warranty (e.g. 12 Months)"
                    value={productForm.warranty}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        warranty: e.target.value,
                      })
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />

                  <input
                    placeholder="Unit (Piece / Set / Kit)"
                    value={productForm.unit}
                    onChange={(e) =>
                      setProductForm({ ...productForm, unit: e.target.value })
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <input
                  required
                  placeholder="Image URL *"
                  value={productForm.imageUrl}
                  onChange={(e) =>
                    setProductForm({ ...productForm, imageUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />

                <textarea
                  required
                  rows={2}
                  placeholder="Part Description *"
                  value={productForm.description}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      description: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.inStock}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          inStock: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-amber-500"
                    />
                    Available in Ready Stock
                  </label>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowProductForm(false)}
                      className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={savingProduct}
                      className="rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white px-5 py-2 text-sm font-bold cursor-pointer"
                    >
                      {savingProduct
                        ? "Saving..."
                        : editingId
                        ? "Update Part"
                        : "Save Part"}
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Part</th>
                      <th className="px-4 py-3">Category / Fit</th>
                      <th className="px-4 py-3">Price</th>
                      <th className="px-4 py-3">Stock</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProducts.map((item) => {
                      const finalPrice = getDiscountedPrice(
                        item.price,
                        item.discountPercent
                      );
                      return (
                        <tr key={item._id} className="hover:bg-slate-50/80">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="h-11 w-11 rounded-lg object-cover bg-slate-100 shrink-0"
                              />
                              <div>
                                <p className="font-bold text-slate-900">
                                  {item.name}
                                </p>
                                <p className="text-xs text-slate-500 font-mono-code">
                                  {item.partNumber || "No SKU"}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-slate-800">
                              {item.category}
                            </p>
                            <p className="text-xs text-slate-500">
                              {item.brand} • {item.vehicleType}
                            </p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-bold text-slate-900">
                              {formatINR(finalPrice)}
                            </p>
                            {Number(item.discountPercent) > 0 && (
                              <span className="text-[11px] font-bold text-amber-700">
                                {item.discountPercent}% OFF (MRP{" "}
                                {formatINR(item.price)})
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => handleQuickStockToggle(item)}
                              className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                                item.inStock
                                  ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                                  : "bg-rose-100 text-rose-800 hover:bg-rose-200"
                              }`}
                            >
                              {item.inStock ? "In Stock" : "Out of Stock"}
                            </button>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditProduct(item)}
                                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                                title="Edit"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(item)}
                                className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PART REQUESTS */}
        {activeTab === "requests" && (
          <div className="space-y-4">
            {partRequests.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
                No custom part requests submitted yet.
              </div>
            ) : (
              partRequests.map((req) => {
                const draft = requestEdits[req._id] || {};
                const statusValue = draft.status ?? req.status;
                const etaValue = draft.etaNote ?? req.etaNote ?? "";
                const priceValue =
                  draft.quotedPrice !== undefined
                    ? draft.quotedPrice
                    : req.quotedPrice ?? "";
                const badge =
                  PART_REQUEST_STATUS_META[req.status] ||
                  PART_REQUEST_STATUS_META.pending;

                return (
                  <div
                    key={req._id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono-code text-xs font-bold bg-slate-900 text-amber-400 px-2.5 py-0.5 rounded-md">
                            {req.trackingCode}
                          </span>
                          {req.urgency === "urgent" && (
                            <span className="rounded-full bg-rose-100 text-rose-700 px-2.5 py-0.5 text-[11px] font-bold uppercase">
                              Urgent
                            </span>
                          )}
                          <span className="text-xs text-slate-400">
                            {formatDateShort(req.createdAt)}
                          </span>
                        </div>
                        <h4 className="text-base font-extrabold text-slate-900 mt-1.5">
                          {req.partName} (Qty: {req.quantity})
                        </h4>
                        <p className="text-xs text-slate-600 mt-0.5">
                          <strong>{req.customerName}</strong> • {req.phone} •{" "}
                          {req.brand} {req.vehicleType}
                          {req.partNumber ? ` • Part #${req.partNumber}` : ""}
                        </p>
                        {req.notes && (
                          <p className="text-xs text-slate-500 mt-1 italic">
                            &ldquo;{req.notes}&rdquo;
                          </p>
                        )}
                      </div>

                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-bold ${badge.badge}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-12 gap-3 pt-3 border-t border-slate-100 items-end">
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">
                          Status
                        </label>
                        <select
                          value={statusValue}
                          onChange={(e) =>
                            setRequestEdits((prev) => ({
                              ...prev,
                              [req._id]: { ...draft, status: e.target.value },
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold"
                        >
                          <option value="pending">Pending Review</option>
                          <option value="sourcing">Sourcing Part</option>
                          <option value="available">Ready at Shop</option>
                          <option value="dispatched">Dispatched</option>
                          <option value="unavailable">Unavailable</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">
                          Quote (INR)
                        </label>
                        <input
                          type="number"
                          min="0"
                          placeholder="e.g. 2400"
                          value={priceValue}
                          onChange={(e) =>
                            setRequestEdits((prev) => ({
                              ...prev,
                              [req._id]: {
                                ...draft,
                                quotedPrice: e.target.value,
                              },
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                        />
                      </div>

                      <div className="sm:col-span-5">
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">
                          Customer ETA / Update Note
                        </label>
                        <input
                          value={etaValue}
                          onChange={(e) =>
                            setRequestEdits((prev) => ({
                              ...prev,
                              [req._id]: { ...draft, etaNote: e.target.value },
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <button
                          type="button"
                          onClick={() => handleSavePartRequest(req)}
                          className="w-full inline-flex items-center justify-center gap-1 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-bold py-2 px-3 text-xs cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Update
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 3: INQUIRIES & QUOTES */}
        {activeTab === "inquiries" && (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
                No inquiries or bulk quotes received yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq._id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${
                            inq.inquiryType === "quote"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {inq.inquiryType === "quote"
                            ? "Bulk Quote"
                            : "General Inquiry"}
                        </span>
                        <span className="text-xs text-slate-400">
                          {formatDateShort(inq.createdAt)}
                        </span>
                      </div>
                      <h4 className="text-base font-extrabold text-slate-900 mt-1">
                        {inq.name} • {inq.phone}
                      </h4>
                      {inq.vehicleInfo && (
                        <p className="text-xs text-slate-500">
                          Vehicle: {inq.vehicleInfo}
                        </p>
                      )}
                    </div>

                    <select
                      value={inq.status || "new"}
                      onChange={(e) =>
                        handleInquiryStatus(inq._id, e.target.value)
                      }
                      className={`rounded-full border px-3 py-1 text-xs font-bold cursor-pointer ${
                        INQUIRY_STATUS_META[inq.status || "new"]
                      }`}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="quoted">Quoted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>

                  <p className="text-sm text-slate-700">{inq.requirement}</p>

                  {inq.items?.length > 0 && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase text-slate-500">
                        Requested Line Items
                      </p>
                      {inq.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between text-xs text-slate-700"
                        >
                          <span>
                            {item.name} × {item.quantity}
                          </span>
                          <span className="font-bold">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: CHATS */}
        {activeTab === "chats" && (
          <div className="space-y-4">
            {chats.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
                No customer desk messages yet.
              </div>
            ) : (
              chats.map((msg) => (
                <div
                  key={msg._id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-extrabold text-slate-900">
                      {msg.customerName || "Guest"}{" "}
                      {msg.phone ? (
                        <span className="text-xs font-semibold text-slate-500">
                          ({msg.phone})
                        </span>
                      ) : null}
                    </p>
                    <span className="text-xs text-slate-400">
                      {formatDateShort(msg.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 bg-slate-50 rounded-xl p-3 border border-slate-100">
                    {msg.message}
                  </p>

                  <div className="flex gap-2">
                    <input
                      placeholder="Add internal/shop reply note..."
                      value={chatReplies[msg._id] ?? msg.adminReply ?? ""}
                      onChange={(e) =>
                        setChatReplies((prev) => ({
                          ...prev,
                          [msg._id]: e.target.value,
                        }))
                      }
                      className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveChatReply(msg)}
                      className="rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                    >
                      Save Note
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
