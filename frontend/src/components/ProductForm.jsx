import React, { useEffect, useState } from "react";
import {
  createProduct,
  updateProduct,
} from "../services/productService";

function ProductForm({ reload, editData, setEditData }) {
  const [form, setForm] = useState({
    nama_produk: "",
    deskripsi: "",
    harga: "",
    stok: "",
  });

  /* isi form saat edit */
  useEffect(() => {
    if (editData) {
      setForm({
        nama_produk: editData.nama_produk || "",
        deskripsi: editData.deskripsi || "",
        harga: editData.harga || "",
        stok: editData.stok || "",
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* 🔥 REAL-TIME HANDLER FIX */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        nama_produk: form.nama_produk,
        deskripsi: form.deskripsi,
        harga: Number(form.harga),
        stok: Number(form.stok),
      };

      if (editData) {
        await updateProduct(editData.id, payload);
      } else {
        await createProduct(payload);
      }

      // reset form
      setForm({
        nama_produk: "",
        deskripsi: "",
        harga: "",
        stok: "",
      });

      setEditData(null);

      // 🔥 INI YANG MEMBUAT REAL-TIME UPDATE TABLE
      await reload();

    } catch (error) {
      console.log("ERROR SUBMIT:", error);
      alert("Gagal menyimpan data");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="nama_produk"
        placeholder="Nama Produk"
        value={form.nama_produk}
        onChange={handleChange}
      />

      <input
        name="deskripsi"
        placeholder="Deskripsi"
        value={form.deskripsi}
        onChange={handleChange}
      />

      <input
        name="harga"
        type="number"
        placeholder="Harga"
        value={form.harga}
        onChange={handleChange}
      />

      <input
        name="stok"
        type="number"
        placeholder="Stok"
        value={form.stok}
        onChange={handleChange}
      />

      <button type="submit">
        {editData ? "Update" : "Tambah"}
      </button>
    </form>
  );
}

export default ProductForm;