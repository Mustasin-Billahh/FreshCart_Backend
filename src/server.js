import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import productRoutes from "./Routes/productRoutes.js";
import orderRoutes from "./Routes/orderRoutes.js";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 6500;

connectDB();

app.use(express.json());
app.use(cors());

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.get("/api", (req, res) => {
  res.send("FreshCart API is running...");
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
