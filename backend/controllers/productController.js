const Product = require("../models/Product");

exports.getProducts = (req, res) => {
  Product.getAll((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.createProduct = (req, res) => {
  console.log("REQ BODY:", req.body);

  Product.create(req.body, (err, result) => {
    if (err) {
      console.log("ERROR:", err);
      return res.status(500).json(err);
    }

    res.json({ message: "Produk berhasil ditambahkan", result });
  });
};

exports.updateProduct = (req, res) => {
  Product.update(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Produk diupdate" });
  });
};

exports.deleteProduct = (req, res) => {
  Product.delete(req.params.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Produk dihapus" });
  });
};