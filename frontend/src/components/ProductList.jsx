import { useEffect, useState } from "react";
import API from "../services/api";

function ProductList() {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <h2>Daftar Produk</h2>
      {products.map((p) => (
        <div key={p.id}>
          <h3>{p.nama_produk}</h3>
          <p>Harga: {p.harga}</p>
          <p>Stok: {p.stok}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;