import { Product } from "../models/Product.js";

export async function getProducts(req, res) {
  const { category, vehicleType, brand, inStock, q } = req.query;
  const filter = {};

  if (category && category !== "All") filter.category = category;
  if (vehicleType && vehicleType !== "All") filter.vehicleType = vehicleType;
  if (brand && brand !== "All") filter.brand = brand;
  if (inStock === "true") filter.inStock = true;

  if (q && q.trim()) {
    const regex = new RegExp(q.trim(), "i");
    filter.$or = [
      { name: regex },
      { description: regex },
      { brand: regex },
      { category: regex },
      { partNumber: regex },
      { vehicleType: regex },
    ];
  }

  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(products);
}

export async function createProduct(req, res) {
  const product = await Product.create(req.body);
  res.status(201).json(product);
}

export async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}

export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Product deleted" });
}
