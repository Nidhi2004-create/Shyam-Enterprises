import { Phone, MapPin, MessageCircle } from "lucide-react";

function Navbar() {
  return (
    <>
      {/* Top Bar */}
      <div className="bg-blue-800 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row justify-between gap-2">
          <p className="flex items-center gap-2">
            <Phone size={16} />
            +91 90789 74730
          </p>

          <p className="flex items-center gap-2">
            <MapPin size={16} />
            Rajendra Hotel, Near New Bustand, Patrapali Chowk
          </p>

          <p className="flex items-center gap-2">
            <MessageCircle size={16} />
            WhatsApp Available
          </p>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-blue-900 tracking-wide">
              SHYAM ENTERPRISES
            </h1>
            <p className="text-xs text-blue-600 font-semibold">
              Trusted Parts. Stronger Performance.
            </p>
          </div>

          <div className="hidden md:flex gap-6 font-medium text-gray-700">
            <a href="#" className="hover:text-blue-700">
              Home
            </a>
            <a href="#" className="hover:text-blue-700">
              Products
            </a>
            <a href="#" className="hover:text-blue-700">
              Request Part
            </a>
            <a href="#" className="hover:text-blue-700">
              Track Request
            </a>
            <a href="#" className="hover:text-blue-700">
              Contact
            </a>
          </div>

          <button className="bg-blue-800 text-white px-4 py-2 rounded-md hover:bg-blue-900">
            Admin
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;