import express from "express";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import barangRoutes from "./routes/barangRoutes.js";
import transaksiRoutes from "./routes/transaksiRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/barang", barangRoutes);
app.use("/api/transaksi", transaksiRoutes);

app.use((req, res) => {
  res.status(404).json({ ok: false, message: "Route tidak ditemukan" });
});

app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});