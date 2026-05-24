import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { api } from "./api";
import Header from "./components/sections/Header";
import HeroSection from "./components/sections/HeroSection";
import ProductsSection from "./components/sections/ProductsSection";
import OffersSection from "./components/sections/OffersSection";
import ContactSection from "./components/sections/ContactSection";
import AdminSection from "./components/admin/AdminSection";

const emptyProduct = {
  name: "",
  category: "Truck Parts",
  description: "",
  price: "",
  imageUrl: "",
  brand: "",
  vehicleType: "",
  inStock: true,
  discountPercent: 0,
};

function App() {
  const [products, setProducts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [chats, setChats] = useState([]);
  const [chatInput, setChatInput] = useState({ customerName: "", phone: "", message: "" });
  const [inquiryInput, setInquiryInput] = useState({ name: "", phone: "", requirement: "" });
  const [productInput, setProductInput] = useState(emptyProduct);
  const [editingId, setEditingId] = useState("");
  const [status, setStatus] = useState("");
  const [adminAuth, setAdminAuth] = useState({ username: "", password: "", token: "" });

  const offerProducts = useMemo(() => products.filter((item) => Number(item.discountPercent) > 0), [products]);

  useEffect(() => {
    api.getProducts().then(setProducts).catch((error) => setStatus(error.message));
  }, []);

  async function refreshAdminData(token) {
    const [inquiriesData, chatsData] = await Promise.all([api.getInquiries(token), api.getChats(token)]);
    setInquiries(inquiriesData);
    setChats(chatsData);
  }

  async function handleAdminLogin(event) {
    event.preventDefault();
    const result = await api.adminLogin({ username: adminAuth.username, password: adminAuth.password });
    const nextAuth = { ...adminAuth, password: "", token: result.token };
    setAdminAuth(nextAuth);
    await refreshAdminData(result.token);
    setStatus("Admin login successful.");
  }

  async function handleInquirySubmit(event) {
    event.preventDefault();
    await api.createInquiry(inquiryInput);
    setInquiryInput({ name: "", phone: "", requirement: "" });
    setStatus("Inquiry submitted successfully.");
  }

  async function handleChatSubmit(event) {
    event.preventDefault();
    await api.createChatMessage(chatInput);
    setChatInput({ ...chatInput, message: "" });
    setStatus("Message sent.");
    if (adminAuth.token) {
      setChats(await api.getChats(adminAuth.token));
    }
  }

  async function handleProductSubmit(event) {
    event.preventDefault();
    const payload = { ...productInput, price: Number(productInput.price), discountPercent: Number(productInput.discountPercent) };

    if (editingId) {
      await api.updateProduct(editingId, payload, adminAuth.token);
      setStatus("Product updated.");
    } else {
      await api.createProduct(payload, adminAuth.token);
      setStatus("Product added.");
    }

    setProductInput(emptyProduct);
    setEditingId("");
    setProducts(await api.getProducts());
  }

  function startEdit(product) {
    setEditingId(product._id);
    setProductInput({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      brand: product.brand,
      vehicleType: product.vehicleType,
      inStock: product.inStock,
      discountPercent: product.discountPercent,
    });
  }

  async function removeProduct(id) {
    await api.deleteProduct(id, adminAuth.token);
    setProducts(await api.getProducts());
    setStatus("Product removed.");
  }

  return (
    <div className="site">
      <Header />
      <HeroSection />
      <ProductsSection products={products} />
      <OffersSection offerProducts={offerProducts} />

      <section id="about-us" className="section container about">
        <h3>About Us</h3>
        <p>Shyam Enterprises serves transporters, mechanics, and fleet owners with genuine automobile components and transparent pricing.</p>
      </section>

      <ContactSection
        inquiryInput={inquiryInput}
        setInquiryInput={setInquiryInput}
        chatInput={chatInput}
        setChatInput={setChatInput}
        chats={chats}
        onInquirySubmit={handleInquirySubmit}
        onChatSubmit={handleChatSubmit}
      />

      <AdminSection
        adminAuth={adminAuth}
        setAdminAuth={setAdminAuth}
        onLogin={handleAdminLogin}
        status={status}
        productInput={productInput}
        setProductInput={setProductInput}
        editingId={editingId}
        onProductSubmit={handleProductSubmit}
        inquiries={inquiries}
        products={products}
        onEdit={startEdit}
        onDelete={removeProduct}
      />
    </div>
  );
}

export default App;
