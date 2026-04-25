const { Parser } = require("json2csv");

exports.exportCSV = (data) => {
  const fields = ["id", "nama", "deskripsi", "harga", "stok", "created_at", "updated_at"];
  const parser = new Parser({ fields });
  return parser.parse(data);
};