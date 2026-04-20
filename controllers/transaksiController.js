import connection from "../database.js";

// GET ALL
export const getAllTransaksi = async (req, res) => {
  try {
    const [rows] = await connection.query(
      `SELECT t.id, t.total_harga, t.user_id, u.email
       FROM transaksi t
       JOIN users u ON t.user_id = u.id`
    );

    return res.json({
      ok: true,
      message: "Berhasil mengambil data transaksi",
      data: rows
    });

  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message
    });
  }
};

// GET BY ID
export const getTransaksiById = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await connection.query(
      `SELECT t.id, t.total_harga, t.user_id, u.email
       FROM transaksi t
       JOIN users u ON t.user_id = u.id
       WHERE t.id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Transaksi tidak ditemukan"
      });
    }

    return res.json({
      ok: true,
      message: "Berhasil mengambil transaksi",
      data: rows[0]
    });

  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message
    });
  }
};

// CREATE
export const createTransaksi = async (req, res) => {
  const { user_id, total_harga } = req.body;

  if (!user_id || total_harga === undefined) {
    return res.status(400).json({
      ok: false,
      message: "user_id dan total_harga wajib diisi"
    });
  }

  if (isNaN(total_harga) || total_harga < 0) {
    return res.status(400).json({
      ok: false,
      message: "total_harga harus angka valid"
    });
  }

  try {
    const [userCheck] = await connection.query(
      "SELECT id FROM users WHERE id = ?",
      [user_id]
    );

    if (userCheck.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "User tidak ditemukan"
      });
    }

    const [result] = await connection.query(
      "INSERT INTO transaksi (user_id, total_harga) VALUES (?, ?)",
      [user_id, total_harga]
    );

    return res.status(201).json({
      ok: true,
      message: "Transaksi berhasil dibuat",
      data: {
        id: result.insertId,
        user_id,
        total_harga
      }
    });

  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message
    });
  }
};

// UPDATE
export const updateTransaksi = async (req, res) => {
  const { id } = req.params;
  const { total_harga } = req.body;

  if (total_harga === undefined) {
    return res.status(400).json({
      ok: false,
      message: "total_harga wajib diisi"
    });
  }

  if (isNaN(total_harga) || total_harga < 0) {
    return res.status(400).json({
      ok: false,
      message: "total_harga harus angka valid"
    });
  }

  try {
    const [check] = await connection.query(
      "SELECT id FROM transaksi WHERE id = ?",
      [id]
    );

    if (check.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Transaksi tidak ditemukan"
      });
    }

    await connection.query(
      "UPDATE transaksi SET total_harga = ? WHERE id = ?",
      [total_harga, id]
    );

    return res.json({
      ok: true,
      message: "Transaksi berhasil diupdate"
    });

  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message
    });
  }
};

// DELETE
export const deleteTransaksi = async (req, res) => {
  const { id } = req.params;

  try {
    const [check] = await connection.query(
      "SELECT id FROM transaksi WHERE id = ?",
      [id]
    );

    if (check.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Transaksi tidak ditemukan"
      });
    }

    await connection.query(
      "DELETE FROM transaksi WHERE id = ?",
      [id]
    );

    return res.json({
      ok: true,
      message: "Transaksi berhasil dihapus"
    });

  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err.message
    });
  }
};