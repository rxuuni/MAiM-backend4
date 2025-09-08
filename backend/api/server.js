import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "../config/db.js"; // ملاحظة: المسار يتغير حسب مكان ملف db.js
import authRoutes from "../routes/authRoutes.js";
import eventRoutes from "../routes/eventRoutes.js";
import toTicketRoutes from "../routes/toTicketRoutes.js";
import analyticsRouter from "../routes/analyticsRoute.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/tickets", toTicketRoutes);
app.use("/api/analytics", analyticsRouter);

// Handler للسيرفرلس فانكشن
const handler = async (req, res) => {
  try {
    await connectDB(); // كل مرة يتأكد من الاتصال
    return app(req, res); // نخلي Express يتعامل مع الطلب
  } catch (err) {
    console.error("DB connection failed:", err.message);
    res.status(500).json({ error: "Database connection failed" });
  }
};

export default handler;
