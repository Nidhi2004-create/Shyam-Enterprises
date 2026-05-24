export default function AdminSection({
  adminAuth,
  setAdminAuth,
  onLogin,
  status,
  productInput,
  setProductInput,
  editingId,
  onProductSubmit,
  inquiries,
  products,
  onEdit,
  onDelete,
}) {
  return (
    <section className="section container admin" id="admin">
      <h3>Admin Panel</h3>
      {status ? <p className="status">{status}</p> : null}

      {!adminAuth.token ? (
        <form onSubmit={onLogin} className="panel admin-form">
          <h4>Admin Login</h4>
          <input placeholder="Username" value={adminAuth.username} onChange={(e) => setAdminAuth({ ...adminAuth, username: e.target.value })} required />
          <input type="password" placeholder="Password" value={adminAuth.password} onChange={(e) => setAdminAuth({ ...adminAuth, password: e.target.value })} required />
          <button type="submit">Login</button>
        </form>
      ) : (
        <>
          <form onSubmit={onProductSubmit} className="panel admin-form">
            <h4>{editingId ? "Edit Product" : "Add Product"}</h4>
            <input placeholder="Product name" value={productInput.name} onChange={(e) => setProductInput({ ...productInput, name: e.target.value })} required />
            <input placeholder="Category" value={productInput.category} onChange={(e) => setProductInput({ ...productInput, category: e.target.value })} required />
            <input placeholder="Brand" value={productInput.brand} onChange={(e) => setProductInput({ ...productInput, brand: e.target.value })} required />
            <input placeholder="Vehicle type" value={productInput.vehicleType} onChange={(e) => setProductInput({ ...productInput, vehicleType: e.target.value })} required />
            <input type="number" min="0" placeholder="Price" value={productInput.price} onChange={(e) => setProductInput({ ...productInput, price: e.target.value })} required />
            <input type="number" min="0" max="90" placeholder="Discount %" value={productInput.discountPercent} onChange={(e) => setProductInput({ ...productInput, discountPercent: e.target.value })} />
            <input placeholder="Image URL" value={productInput.imageUrl} onChange={(e) => setProductInput({ ...productInput, imageUrl: e.target.value })} required />
            <textarea placeholder="Description" value={productInput.description} onChange={(e) => setProductInput({ ...productInput, description: e.target.value })} required />
            <label className="inline"><input type="checkbox" checked={productInput.inStock} onChange={(e) => setProductInput({ ...productInput, inStock: e.target.checked })} /> In stock</label>
            <button type="submit">{editingId ? "Update" : "Add"} Product</button>
          </form>

          <div className="admin-grid">
            <div>
              <h4>All Inquiries</h4>
              {inquiries.map((item) => (
                <p key={item._id}><strong>{item.name}</strong> ({item.phone}) - {item.requirement}</p>
              ))}
            </div>
            <div>
              <h4>Manage Products</h4>
              {products.map((item) => (
                <div key={item._id} className="manage-item">
                  <span>{item.name}</span>
                  <button type="button" onClick={() => onEdit(item)}>Edit</button>
                  <button type="button" className="danger" onClick={() => onDelete(item._id)}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
