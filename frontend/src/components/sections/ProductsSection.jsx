export default function ProductsSection({ products }) {
  return (
    <section id="products" className="section container">
      <h3>Products Catalogue</h3>
      <div className="cards">
        {products.map((product) => (
          <article key={product._id} className="card">
            <img src={product.imageUrl} alt={product.name} />
            <h4>{product.name}</h4>
            <p>{product.description}</p>
            <p className="meta">{product.category} | {product.brand} | {product.vehicleType}</p>
            <p className="price">INR {Number(product.price).toLocaleString("en-IN")}</p>
            <p className={product.inStock ? "stock" : "stock out"}>{product.inStock ? "In Stock" : "Out of Stock"}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
