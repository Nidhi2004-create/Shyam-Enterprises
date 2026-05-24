export default function OffersSection({ offerProducts }) {
  return (
    <section id="offers" className="section offer-wrap">
      <div className="container">
        <h3>Current Deals & Offers</h3>
        <div className="offers">
          {offerProducts.length === 0 && <p>No active offers right now.</p>}
          {offerProducts.map((item) => (
            <div key={item._id} className="offer-card">
              <strong>{item.discountPercent}% OFF</strong>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
