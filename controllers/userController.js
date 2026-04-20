import connection from "../database.js";

export const getAllUsers = async (req, res) => {
  try {
    const [rows] = await connection.query("SELECT id, email FROM users");
    return res.json({ ok: true, message: "Berhasil mengambil data user", data: rows });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};