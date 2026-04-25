import React, { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";
import { getProducts } from "../services/productService";

function AdminDashboard() {
  // 🧠 STATE
  const [products, setProducts] = useState([]);
  const [editData, setEditData] = useState(null);

  // 🔄 FETCH DATA (READ)
  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.log("Gagal load data:", err);
    }
  };

  // 🚀 LOAD SAAT HALAMAN DIBUKA
  useEffect(() => {
    fetchProducts();
  }, []);

  // ✏️ HANDLE EDIT (KIRIM DATA KE FORM)
  const handleEdit = (item) => {
    setEditData(item);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>

      {/* FORM CREATE / UPDATE */}
      <ProductForm
        reload={fetchProducts}
        editData={editData}
        setEditData={setEditData}
      />

      {/* TABLE DATA */}
      <ProductTable
        data={products}
        reload={fetchProducts}
        setEditData={handleEdit}
      />
    </div>
  );
}

export default AdminDashboard;