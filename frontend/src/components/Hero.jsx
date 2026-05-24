function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        {/* Left Content */}
        <div>
          <p className="text-blue-700 font-bold mb-2 uppercase tracking-wide">
            Welcome to Shyam Enterprises
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-950 leading-tight">
            Motor Parts for Trucks, Trailers, Tractors & Commercial Vehicles
          </h2>

          <p className="text-gray-700 mt-4 text-lg">
            Genuine spare parts, timely delivery and competitive pricing for
            TATA, Ashok Leyland, BharatBenz, Eicher and Mahindra vehicles.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <button className="bg-blue-800 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-900">
              View Products
            </button>

            <button className="bg-gray-900 text-white px-6 py-3 rounded-md font-semibold hover:bg-black">
              Request a Part
            </button>

            <button className="border-2 border-blue-800 text-blue-800 px-6 py-3 rounded-md font-semibold hover:bg-blue-50">
              WhatsApp Now
            </button>
          </div>
        </div>

        {/* Right Image Box */}
        <div className="bg-white p-4 rounded-xl shadow-xl border border-blue-100">
          <img
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=900"
            alt="Truck Parts"
            className="rounded-xl w-full h-[350px] object-cover"
          />

          <div className="grid grid-cols-3 gap-3 mt-4 text-center">
            <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
              <h3 className="font-bold text-blue-800">100%</h3>
              <p className="text-sm text-gray-600">Genuine Parts</p>
            </div>

            <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
              <h3 className="font-bold text-blue-800">Fast</h3>
              <p className="text-sm text-gray-600">Delivery</p>
            </div>

            <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
              <h3 className="font-bold text-blue-800">Easy</h3>
              <p className="text-sm text-gray-600">Billing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;