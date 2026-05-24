import { Product } from "./models/Product.js";

const seedProducts = [
  {
    name: "Heavy Duty Brake Drum",
    category: "Truck Parts",
    description: "Heat-resistant brake drum for long-haul trucks.",
    price: 4800,
    imageUrl: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=900",
    brand: "TATA",
    vehicleType: "Truck",
    inStock: true,
    discountPercent: 10,
  },
  {
    name: "Trailer Suspension Kit",
    category: "Trailer Parts",
    description: "Reinforced suspension kit for loaded trailers.",
    price: 11900,
    imageUrl: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=900",
    brand: "Ashok Leyland",
    vehicleType: "Trailer",
    inStock: true,
    discountPercent: 15,
  },
  {
    name: "Clutch Plate Assembly",
    category: "Commercial Parts",
    description: "Durable clutch set for high torque commercial vehicles.",
    price: 6200,
    imageUrl: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=900",
    brand: "Eicher",
    vehicleType: "Truck",
    inStock: false,
    discountPercent: 0,
  },
];

export async function seedInitialProducts() {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(seedProducts);
    console.log("Seeded initial products");
  }
}
