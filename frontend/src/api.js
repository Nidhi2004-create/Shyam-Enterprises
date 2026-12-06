const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, options = {}, token = "") {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || "Request failed");
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  // Public storefront
  getProducts: () => request("/products"),
  createInquiry: (payload, customerToken = "") =>
    request(
      "/inquiries",
      { method: "POST", body: JSON.stringify(payload) },
      customerToken
    ),
  createChatMessage: (payload) =>
    request("/chats", { method: "POST", body: JSON.stringify(payload) }),
  createPartRequest: (payload, customerToken = "") =>
    request(
      "/part-requests",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      customerToken
    ),
  trackPartRequests: ({ code, phone }) => {
    const params = new URLSearchParams();
    if (code) params.set("code", code);
    if (phone) params.set("phone", phone);
    return request(`/part-requests/track?${params.toString()}`);
  },

  // Customer auth
  registerCustomer: (payload) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  loginCustomer: (payload) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getCustomerProfile: (token) => request("/auth/me", {}, token),

  // Admin portal
  adminLogin: (payload) =>
    request("/admin/login", { method: "POST", body: JSON.stringify(payload) }),
  verifyAdmin: (token) => request("/admin/verify", {}, token),
  getInquiries: (token) => request("/admin/inquiries", {}, token),
  updateInquiryStatus: (id, status, token) =>
    request(
      `/admin/inquiries/${id}`,
      { method: "PATCH", body: JSON.stringify({ status }) },
      token
    ),
  getChats: (token) => request("/admin/chats", {}, token),
  replyChatMessage: (id, adminReply, token) =>
    request(
      `/admin/chats/${id}`,
      { method: "PATCH", body: JSON.stringify({ adminReply }) },
      token
    ),
  getPartRequests: (token) => request("/admin/part-requests", {}, token),
  updatePartRequest: (id, payload, token) =>
    request(
      `/admin/part-requests/${id}`,
      { method: "PATCH", body: JSON.stringify(payload) },
      token
    ),
  createProduct: (payload, token) =>
    request(
      "/products",
      { method: "POST", body: JSON.stringify(payload) },
      token
    ),
  updateProduct: (id, payload, token) =>
    request(
      `/products/${id}`,
      { method: "PUT", body: JSON.stringify(payload) },
      token
    ),
  deleteProduct: (id, token) =>
    request(`/products/${id}`, { method: "DELETE" }, token),
};
