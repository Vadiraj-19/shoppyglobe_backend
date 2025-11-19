import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./Router/user.js";
import productRoutes from "./Router/productRouter.js";
import cartRoutes from "./Router/cartRouter.js";
import { PostProducts } from "./controller/productController.js";


dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173"
}));

app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);

mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/Details")
  .then(async() => {
    console.log("✅ MongoDB connected");
    await PostProducts()
    app.listen(8080, () => {
      console.log("🚀 Server running at http://localhost:8080");
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
