import { Product } from "./models/Product.js";

const seedProducts = [
  {
    name: "Heavy Duty Brake Drum Assembly",
    category: "Brake Parts",
    description:
      "Heat-treated cast iron rear brake drum engineered for long-haul commercial trucks and tippers.",
    price: 4800,
    imageUrl: "/images/brake-drum.jpg",
    brand: "TATA",
    vehicleType: "Truck",
    partNumber: "SE-BRK-401",
    warranty: "12 Months",
    unit: "Piece",
    inStock: true,
    discountPercent: 10,
  },
  {
    name: "Trailer Leaf Spring & Suspension Kit",
    category: "Trailer Parts",
    description:
      "Reinforced multi-leaf suspension hanger and equalizer kit built for heavy loaded trailers.",
    price: 11900,
    imageUrl: "/images/trailer-suspension.jpg",
    brand: "Ashok Leyland",
    vehicleType: "Trailer",
    partNumber: "SE-TRL-882",
    warranty: "12 Months",
    unit: "Set",
    inStock: true,
    discountPercent: 15,
  },
  {
    name: "Commercial Clutch Plate & Pressure Assembly",
    category: "Clutch Parts",
    description:
      "High-torque diaphragm clutch plate set for stop-and-go highway and mining fleet operations.",
    price: 6200,
    imageUrl: "/images/clutch-plate.jpg",
    brand: "Eicher",
    vehicleType: "Truck",
    partNumber: "SE-CLT-310",
    warranty: "6 Months",
    unit: "Set",
    inStock: true,
    discountPercent: 8,
  },
  {
    name: "Diesel Engine Spin-On Oil Filter",
    category: "Filters & Oil",
    description:
      "High-efficiency pleated media oil filter for tractor and BS-VI commercial diesel engines.",
    price: 680,
    imageUrl: "/images/oil-filter.jpg",
    brand: "Mahindra",
    vehicleType: "Tractor",
    partNumber: "SE-FLT-115",
    warranty: "OEM Spec",
    unit: "Piece",
    inStock: true,
    discountPercent: 0,
  },
  {
    name: "24V Heavy Truck LED Headlight Unit",
    category: "Electrical Parts",
    description:
      "Weatherproof high-lumen 24V sealed beam headlamp assembly with clear polycarbonate lens.",
    price: 2450,
    imageUrl: "/images/truck-headlight.jpg",
    brand: "BharatBenz",
    vehicleType: "Truck",
    partNumber: "SE-ELC-509",
    warranty: "6 Months",
    unit: "Pair",
    inStock: true,
    discountPercent: 12,
  },
  {
    name: "Heavy Vehicle Suspension Bush Kit",
    category: "Suspension Parts",
    description:
      "Polyurethane and forged steel axle bush kit reducing vibration on rough highway routes.",
    price: 1850,
    imageUrl: "/images/suspension-bush.jpg",
    brand: "TATA",
    vehicleType: "Heavy Vehicle",
    partNumber: "SE-SUS-204",
    warranty: "6 Months",
    unit: "Kit",
    inStock: true,
    discountPercent: 0,
  },
  {
    name: "Air Brake Chamber Type 24/24",
    category: "Brake Parts",
    description:
      "Double-diaphragm spring brake actuator for multi-axle trailers and passenger buses.",
    price: 3400,
    imageUrl: "/images/air-brake-chamber.jpg",
    brand: "Ashok Leyland",
    vehicleType: "Bus",
    partNumber: "SE-BRK-612",
    warranty: "12 Months",
    unit: "Piece",
    inStock: true,
    discountPercent: 5,
  },
  {
    name: "Turbocharger Intercooler Hose Set",
    category: "Engine Parts",
    description:
      "4-ply silicone reinforced turbo hose kit engineered to resist high boost pressure and oil mist.",
    price: 2900,
    imageUrl: "/images/turbo-hose.jpg",
    brand: "BharatBenz",
    vehicleType: "Heavy Vehicle",
    partNumber: "SE-ENG-718",
    warranty: "6 Months",
    unit: "Set",
    inStock: false,
    discountPercent: 0,
  },
  {
    name: "Trailer Hub Seal & Bearing Kit",
    category: "Trailer Parts",
    description:
      "Precision tapered roller bearings with high-temp hub oil seal for 10-ton trailer axles.",
    price: 3950,
    imageUrl: "/images/hub-bearing-kit.jpg",
    brand: "Universal",
    vehicleType: "Trailer",
    partNumber: "SE-TRL-905",
    warranty: "12 Months",
    unit: "Kit",
    inStock: true,
    discountPercent: 10,
  },
];

export async function seedInitialProducts() {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(seedProducts);
    console.log("Seeded initial products");
  }
}
