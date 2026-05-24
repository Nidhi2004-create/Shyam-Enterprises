const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, options = {}, token = "") {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || "Request failed");
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  getProducts: () => request("/products"),
  createInquiry: (payload) => request("/inquiries", { method: "POST", body: JSON.stringify(payload) }),
  createChatMessage: (payload) => request("/chats", { method: "POST", body: JSON.stringify(payload) }),
  adminLogin: (payload) => request("/admin/login", { method: "POST", body: JSON.stringify(payload) }),
  getInquiries: (token) => request("/admin/inquiries", {}, token),
  getChats: (token) => request("/admin/chats", {}, token),
  createProduct: (payload, token) => request("/products", { method: "POST", body: JSON.stringify(payload) }, token),
  updateProduct: (id, payload, token) => request(`/products/${id}`, { method: "PUT", body: JSON.stringify(payload) }, token),
  deleteProduct: (id, token) => request(`/products/${id}`, { method: "DELETE" }, token),
};
