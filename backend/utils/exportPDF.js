const PDFDocument = require("pdfkit");
const db = require("../config/db");

exports.exportPDF = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json(err);

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=products.pdf");

    doc.pipe(res);

    doc.fontSize(18).text("DATA PRODUK TOKO ELEKTRONIK", { align: "center" });
    doc.moveDown();

    results.forEach((p, i) => {
      doc.fontSize(12).text(
        `${i + 1}. ${p.nama_produk} | ${p.deskripsi} | Rp${p.harga} | Stok: ${p.stok}`
      );
    });

    doc.end();
  });
};