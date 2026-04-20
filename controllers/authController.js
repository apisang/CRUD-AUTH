import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import connection from "../database.js";
import { JWT_SECRET } from "../middleware/auth.js";

export const register = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ ok: false, message: "Email dan password wajib diisi" });
  }

  try {
    const [existing] = await connection.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );
    if (existing.length > 0) {
      return res.status(400).json({ ok: false, message: "Email sudah terdaftar" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await connection.query(
      "INSERT INTO users (email, password) VALUES (?, ?)",
      [email, hashedPassword]
    );

    return res.status(201).json({
      ok: true,
      message: "Registrasi berhasil",
      data: { id: result.insertId, email },
    });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ ok: false, message: "Email dan password wajib diisi" });
  }

  try {
    const [rows] = await connection.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ ok: false, message: "Email atau password salah" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ ok: false, message: "Email atau password salah" });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.json({
      ok: true,
      message: "Login berhasil",
      data: { token },
    });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};