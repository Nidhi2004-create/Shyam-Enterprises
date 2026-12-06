import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDatabase } from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import partRequestRoutes from "./routes/partRequestRoutes.js";
import { seedInitialProducts } from "./seed.js";

const app = express();

const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean);

if (process.env.VERCEL_URL) {
  allowedOrigins.push(`https://${process.env.VERCEL_URL}`);
}
if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  allowedOrigins.push(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
}

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.includes("*") ||
        allowedOrigins.includes(origin) ||
        (process.env.VERCEL && origin.endsWith(".vercel.app"))
      ) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
  })
);
app.use(express.json());
app.use(morgan("dev"));

let seedPromise = null;

async function ensureDatabaseReady() {
  await connectDatabase(process.env.MONGODB_URI);
  if (!seedPromise) {
    seedPromise = seedInitialProducts().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  await seedPromise;
}

app.use(async (req, res, next) => {
  if (req.path === "/api/health") return next();
  try {
    await ensureDatabaseReady();
    return next();
  } catch (error) {
    return next(error);
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "shyam-enterprises-api" });
});

app.use("/api/products", productRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/part-requests", partRequestRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

app.use((error, req, res, next) => {
  console.error(error);
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: "Duplicate record conflict" });
  }
  res.status(500).json({ message: "Internal server error" });
});

export { app, ensureDatabaseReady };
export default app;
