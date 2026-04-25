import React, { useEffect, useState } from "react";
import { getProducts } from "../api/productAPI";

function ProductPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  return (
    <div>
      <h2>Data Produk</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Harga</th>
            <th>Stok</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.nama_produk}</td>
              <td>{p.harga}</td>
              <td>{p.stok}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductPage;