export default function Header() {
  const navLinks = ["Home", "Products", "Offers", "About Us", "Contact", "Admin"];

  return (
    <header className="topbar">
      <div className="container nav-row">
        <div>
          <h1>SHYAM ENTERPRISES</h1>
          <p>Trusted Parts. Stronger Performance.</p>
        </div>
        <nav>
          {navLinks.map((label) => (
            <a key={label} href={`#${label.toLowerCase().replace(/ /g, "-")}`}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
