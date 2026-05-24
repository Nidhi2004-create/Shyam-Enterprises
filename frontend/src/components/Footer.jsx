function Footer() {
  return (
    <footer className="bg-blue-950 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-extrabold text-white">
            SHYAM ENTERPRISES
          </h2>
          <p className="text-blue-100 mt-3">
            Trusted parts. Stronger performance. Motor parts for trucks,
            trailers, tractors and commercial vehicles.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-3 text-white">We Deal In</h3>
          <ul className="space-y-2 text-blue-100">
            <li>TATA</li>
            <li>Ashok Leyland</li>
            <li>BharatBenz</li>
            <li>Eicher</li>
            <li>Mahindra</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-3 text-white">Contact</h3>
          <p className="text-blue-100">Phone: +91 90789 74730</p>
          <p className="text-blue-100">Email: kediasanjay09@gmail.com</p>
          <p className="text-blue-100">
            Address: Rajendra Hotel, Near New Bustand, Patrapali Chowk
          </p>
        </div>
      </div>

      <div className="border-t border-blue-800 text-center py-4 text-blue-200">
        © 2026 Shyam Enterprises. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;