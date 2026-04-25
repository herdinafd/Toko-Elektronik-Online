const ExcelJS = require("exceljs");

exports.exportXLSX = async (data, res) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Produk");

  sheet.columns = [
    { header: "ID", key: "id" },
    { header: "Nama", key: "nama_produk" },
    { header: "Deskripsi", key: "deskripsi" },
    { header: "Harga", key: "harga" },
    { header: "Stok", key: "stok" },
  ];

  data.forEach((item) => sheet.addRow(item));

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );

  await workbook.xlsx.write(res);
  res.end();
};