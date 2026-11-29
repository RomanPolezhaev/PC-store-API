import express from "express";

import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

import { requireAuth } from "./middleware/requireAuth.js";
import { requireRole } from "./middleware/requireRole.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/orders", orderRoutes);

app.get("/api/profile", requireAuth, function (req, res) {
  res.status(200).json({
    message: "Authorized successfully",
    user: req.user,
  });
});

app.get("/api/admin", requireAuth, requireRole("admin"), function (req, res) {
  res.status(200).json({
    message: "Welcome, administrator!",
  });
});

app.use(errorHandler);

export default app;
