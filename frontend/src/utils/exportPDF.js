import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportToPDF = (products) => {
  const doc = new jsPDF();

  doc.text("Daftar Produk", 14, 10);

  const tableData = products.map((p) => [
    p.id,
    p.name,
    p.price,
    p.stock,
  ]);

  autoTable(doc, {
    head: [["ID", "Nama Produk", "Harga", "Stok"]],
    body: tableData,
  });

  doc.save("produk.pdf");
};