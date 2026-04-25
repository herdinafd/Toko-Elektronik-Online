import React from "react";
import {
  deleteProduct,
  exportPDF,
  exportXLSX,
} from "../services/productService";

function ProductTable({ data, reload, setEditData }) {
  const handleDelete = async (id) => {
    await deleteProduct(id);
    reload(); // 🔥 REAL TIME DELETE UPDATE
  };

  return (
    <div>
      <h3>Data Produk</h3>

      {/* EXPORT */}
      <div style={{ marginBottom: 10 }}>
        <button onClick={exportPDF}>Export PDF</button>
        <button onClick={exportXLSX} style={{ marginLeft: 10 }}>
          Export XLSX
        </button>
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Deskripsi</th>
            <th>Harga</th>
            <th>Stok</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nama_produk}</td>
              <td>{item.deskripsi}</td>
              <td>{item.harga}</td>
              <td>{item.stok}</td>
              <td>
                <button onClick={() => setEditData(item)}>
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  style={{ marginLeft: 5 }}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;