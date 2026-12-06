import { useCallback, useEffect, useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { api } from "./api";
import { FALLBACK_PRODUCTS } from "./constants/shopConfig";
import { buildWhatsAppUrl } from "./utils/formatters";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/home/HeroSection";
import WhyChooseSection from "./components/home/WhyChooseSection";
import OffersSection from "./components/catalogue/OffersSection";
import ProductsSection from "./components/catalogue/ProductsSection";
import ProductDetailModal from "./components/catalogue/ProductDetailModal";
import QuoteDrawer from "./components/quote/QuoteDrawer";
import PartRequestSection from "./components/requests/PartRequestSection";
import ContactSection from "./components/contact/ContactSection";
import AdminDashboard from "./components/admin/AdminDashboard";
import AuthModal from "./components/auth/AuthModal";
import CustomerAccountModal from "./components/auth/CustomerAccountModal";
import Toast from "./components/common/Toast";

const ADMIN_TOKEN_KEY = "shyam_admin_token";
const CUSTOMER_TOKEN_KEY = "shyam_customer_token";
const QUOTE_CART_KEY = "shyam_quote_cart";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [isFallbackMode, setIsFallbackMode] = useState(false);

  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    vehicleType: "All",
    brand: "All",
    inStockOnly: false,
    sortBy: "featured",
  });

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [prefillPartName, setPrefillPartName] = useState("");

  const [quoteItems, setQuoteItems] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(QUOTE_CART_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminToken, setAdminToken] = useState(
    () => sessionStorage.getItem(ADMIN_TOKEN_KEY) || ""
  );
  const [customerToken, setCustomerToken] = useState(
    () => localStorage.getItem(CUSTOMER_TOKEN_KEY) || ""
  );
  const [customerUser, setCustomerUser] = useState(null);
  const [customerInquiries, setCustomerInquiries] = useState([]);
  const [customerPartRequests, setCustomerPartRequests] = useState([]);

  const [authModalState, setAuthModalState] = useState({
    open: false,
    role: "customer",
  });
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const [inquiries, setInquiries] = useState([]);
  const [chats, setChats] = useState([]);
  const [partRequests, setPartRequests] = useState([]);

  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, type = "info", action = null) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [
      ...prev,
      {
        id,
        message,
        type,
        actionLabel: action?.label || "",
        onAction: action?.onClick || null,
      },
    ]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const loadProducts = useCallback(async () => {
    setLoadingProducts(true);
    try {
      const data = await api.getProducts();
      setProducts(data);
      setIsFallbackMode(false);
    } catch {
      setProducts(FALLBACK_PRODUCTS);
      setIsFallbackMode(true);
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  const loadAdminData = useCallback(async (token) => {
    if (!token) return;
    const [inqData, chatData, reqData] = await Promise.all([
      api.getInquiries(token),
      api.getChats(token),
      api.getPartRequests(token),
    ]);
    setInquiries(inqData);
    setChats(chatData);
    setPartRequests(reqData);
  }, []);

  useEffect(() => {
    let active = true;
    api
      .getProducts()
      .then((data) => {
        if (!active) return;
        setProducts(data);
        setIsFallbackMode(false);
      })
      .catch(() => {
        if (!active) return;
        setProducts(FALLBACK_PRODUCTS);
        setIsFallbackMode(true);
      })
      .finally(() => {
        if (active) setLoadingProducts(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const loadCustomerActivity = useCallback(async (token) => {
    if (!token) return;
    const data = await api.getCustomerProfile(token);
    setCustomerUser(data.user);
    setCustomerInquiries(data.inquiries || []);
    setCustomerPartRequests(data.partRequests || []);
  }, []);

  useEffect(() => {
    if (!customerToken) return;
    api
      .getCustomerProfile(customerToken)
      .then((data) => {
        setCustomerUser(data.user);
        setCustomerInquiries(data.inquiries || []);
        setCustomerPartRequests(data.partRequests || []);
      })
      .catch(() => {
        localStorage.removeItem(CUSTOMER_TOKEN_KEY);
        setCustomerToken("");
        setCustomerUser(null);
      });
  }, [customerToken]);

  useEffect(() => {
    if (!adminToken) return;
    api
      .verifyAdmin(adminToken)
      .then(() => loadAdminData(adminToken))
      .catch(() => {
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
        setAdminToken("");
      });
  }, [adminToken, loadAdminData]);

  useEffect(() => {
    try {
      localStorage.setItem(QUOTE_CART_KEY, JSON.stringify(quoteItems));
    } catch {
      // ignore storage errors
    }
  }, [quoteItems]);

  const offerProducts = useMemo(
    () => products.filter((item) => Number(item.discountPercent) > 0),
    [products]
  );

  const totalQuoteCount = useMemo(
    () => quoteItems.reduce((sum, item) => sum + item.quantity, 0),
    [quoteItems]
  );

  function handleAddToQuote(product, qty = 1) {
    setQuoteItems((prev) => {
      const existing = prev.find((p) => p._id === product._id);
      if (existing) {
        return prev.map((p) =>
          p._id === product._id ? { ...p, quantity: p.quantity + qty } : p
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
    notify(`Added "${product.name}" to your Quote List.`, "success", {
      label: "Open Quote List →",
      onClick: () => setIsQuoteOpen(true),
    });
  }

  function handleUpdateQuoteQty(productId, nextQty) {
    if (nextQty <= 0) {
      setQuoteItems((prev) => prev.filter((item) => item._id !== productId));
      return;
    }
    setQuoteItems((prev) =>
      prev.map((item) =>
        item._id === productId ? { ...item, quantity: nextQty } : item
      )
    );
  }

  function handleRemoveQuoteItem(productId) {
    setQuoteItems((prev) => prev.filter((item) => item._id !== productId));
  }

  async function handleSubmitQuote(payload) {
    try {
      await api.createInquiry(payload, customerToken);
      notify(
        "Official quote request submitted! Our counter desk will contact you shortly.",
        "success"
      );
      if (customerToken) {
        loadCustomerActivity(customerToken).catch(() => {});
      }
    } catch (error) {
      notify(error.message || "Could not submit quote request.", "error");
      throw error;
    }
  }

  function handleRequestPartPrefill(partName) {
    setPrefillPartName(partName || "");
    document
      .getElementById("request-part")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleCustomerAuthSuccess(data) {
    localStorage.setItem(CUSTOMER_TOKEN_KEY, data.token);
    setCustomerToken(data.token);
    setCustomerUser(data.user);
    await loadCustomerActivity(data.token).catch(() => {});
  }

  function handleCustomerLogout() {
    localStorage.removeItem(CUSTOMER_TOKEN_KEY);
    setCustomerToken("");
    setCustomerUser(null);
    setCustomerInquiries([]);
    setCustomerPartRequests([]);
    notify("Signed out of your customer account.", "info");
  }

  async function handleAdminLoginSuccess(token) {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    setAdminToken(token);
    setIsAdminOpen(true);
    await loadAdminData(token);
  }

  function handleAdminLogout() {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    setAdminToken("");
    setInquiries([]);
    setChats([]);
    setPartRequests([]);
    notify("Signed out of Admin Console.", "info");
  }

  async function handleAdminRefresh() {
    await Promise.all([loadProducts(), loadAdminData(adminToken)]);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        quoteCount={totalQuoteCount}
        onOpenQuote={() => setIsQuoteOpen(true)}
        customerUser={customerUser}
        onOpenAuth={(role = "customer") =>
          setAuthModalState({ open: true, role })
        }
        onOpenCustomerAccount={() => {
          loadCustomerActivity(customerToken).catch(() => {});
          setIsAccountOpen(true);
        }}
        isAdminOpen={isAdminOpen}
        onToggleAdmin={(open) => {
          if (open && !adminToken) {
            setAuthModalState({ open: true, role: "admin" });
          } else {
            setIsAdminOpen(open);
          }
        }}
      />

      {isAdminOpen ? (
        <main className="flex-1">
          <AdminDashboard
            token={adminToken}
            products={products}
            inquiries={inquiries}
            chats={chats}
            partRequests={partRequests}
            onLoginSuccess={handleAdminLoginSuccess}
            onLogout={handleAdminLogout}
            onRefreshAll={handleAdminRefresh}
            onBackToStore={() => setIsAdminOpen(false)}
            onNotify={notify}
          />
        </main>
      ) : (
        <main className="flex-1">
          <HeroSection
            totalProducts={products.length}
            onQuickSearch={(q) =>
              setFilters((prev) => ({ ...prev, search: q }))
            }
            onSelectVehicleType={(vehicleType) =>
              setFilters((prev) => ({ ...prev, vehicleType }))
            }
          />

          <OffersSection
            offerProducts={offerProducts}
            onSelectProduct={setSelectedProduct}
            onAddToQuote={handleAddToQuote}
          />

          <ProductsSection
            products={products}
            loading={loadingProducts}
            isFallbackMode={isFallbackMode}
            filters={filters}
            setFilters={setFilters}
            onSelectProduct={setSelectedProduct}
            onAddToQuote={handleAddToQuote}
            onRequestPartPrefill={handleRequestPartPrefill}
          />

          <PartRequestSection
            partNameInput={prefillPartName}
            onPartNameChange={setPrefillPartName}
            customerUser={customerUser}
            customerToken={customerToken}
            onNotify={notify}
          />

          <WhyChooseSection />

          <ContactSection
            customerUser={customerUser}
            customerToken={customerToken}
            onNotify={notify}
          />
        </main>
      )}

      <Footer
        onOpenAdmin={() => {
          if (!adminToken) {
            setAuthModalState({ open: true, role: "admin" });
          } else {
            setIsAdminOpen(true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      />

      {!isAdminOpen && (
        <a
          href={buildWhatsAppUrl(
            "Hello Shyam Enterprises, I need help with commercial vehicle spare parts."
          )}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-3 text-xs shadow-xl transition"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp Parts Desk</span>
        </a>
      )}

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToQuote={handleAddToQuote}
        onRequestPart={handleRequestPartPrefill}
      />

      <QuoteDrawer
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        items={quoteItems}
        customerUser={customerUser}
        onUpdateQty={handleUpdateQuoteQty}
        onRemoveItem={handleRemoveQuoteItem}
        onClearCart={() => setQuoteItems([])}
        onSubmitQuote={handleSubmitQuote}
      />

      <AuthModal
        key={`${authModalState.open}-${authModalState.role}`}
        isOpen={authModalState.open}
        initialRole={authModalState.role}
        onClose={() => setAuthModalState({ open: false, role: "customer" })}
        onCustomerAuthSuccess={handleCustomerAuthSuccess}
        onAdminAuthSuccess={handleAdminLoginSuccess}
        onNotify={notify}
      />

      <CustomerAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        user={customerUser}
        inquiries={customerInquiries}
        partRequests={customerPartRequests}
        onRefresh={() => loadCustomerActivity(customerToken)}
        onLogout={handleCustomerLogout}
      />

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
