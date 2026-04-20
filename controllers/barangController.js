import connection from "../database.js";

const validate = ({ nama_barang, harga, stok }) => {
  if (!nama_barang || harga === undefined || stok === undefined) {
    return "nama_barang, harga, dan stok wajib diisi";
  }
  if (isNaN(harga) || isNaN(stok)) {
    return "harga dan stok harus berupa angka";
  }
  return null;
};

export const getAllBarang = async (req, res) => {
  try {
    const [rows] = await connection.query("SELECT * FROM barang");
    return res.json({ ok: true, message: "Berhasil mengambil data barang", data: rows });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

export const getBarangById = async (req, res) => {
  try {
    const [rows] = await connection.query("SELECT * FROM barang WHERE id = ?", [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ ok: false, message: "Barang tidak ditemukan" });
    }
    return res.json({ ok: true, message: "Berhasil mengambil data barang", data: rows[0] });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

export const createBarang = async (req, res) => {
  const { nama_barang, harga, stok } = req.body;
  const error = validate({ nama_barang, harga, stok });
  if (error) return res.status(400).json({ ok: false, message: error });

  try {
    const [result] = await connection.query(
      "INSERT INTO barang (nama_barang, harga, stok) VALUES (?, ?, ?)",
      [nama_barang, harga, stok]
    );
    return res.status(201).json({
      ok: true,
      message: "Barang berhasil ditambahkan",
      data: { id: result.insertId, nama_barang, harga, stok },
    });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

export const updateBarang = async (req, res) => {
  const { nama_barang, harga, stok } = req.body;
  const error = validate({ nama_barang, harga, stok });
  if (error) return res.status(400).json({ ok: false, message: error });

  try {
    const [result] = await connection.query(
      "UPDATE barang SET nama_barang = ?, harga = ?, stok = ? WHERE id = ?",
      [nama_barang, harga, stok, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: "Barang tidak ditemukan" });
    }
    return res.json({
      ok: true,
      message: "Barang berhasil diupdate",
      data: { id: Number(req.params.id), nama_barang, harga, stok },
    });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

export const deleteBarang = async (req, res) => {
  try {
    const [result] = await connection.query("DELETE FROM barang WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: "Barang tidak ditemukan" });
    }
    return res.json({ ok: true, message: "Barang berhasil dihapus", data: null });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};