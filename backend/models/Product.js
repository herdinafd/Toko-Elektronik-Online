const db = require("../config/db");

const Product = {
  getAll: (cb) => {
    db.query("SELECT * FROM products ORDER BY id DESC", cb);
  },

  create: (data, cb) => {
    const sql = `
      INSERT INTO products (nama_produk, deskripsi, harga, stok)
      VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [
      data.nama_produk,
      data.deskripsi,
      data.harga,
      data.stok,
    ], cb);
  },

  update: (id, data, cb) => {
    const sql = `
      UPDATE products 
      SET nama_produk=?, deskripsi=?, harga=?, stok=? 
      WHERE id=?
    `;

    db.query(sql, [
      data.nama_produk,
      data.deskripsi,
      data.harga,
      data.stok,
      id,
    ], cb);
  },

  delete: (id, cb) => {
    db.query("DELETE FROM products WHERE id=?", [id], cb);
  },
};

module.exports = Product;