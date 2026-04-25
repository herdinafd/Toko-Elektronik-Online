import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ProductTable from "../components/ProductTable";

export default function Dashboard() {
  // 🔥 STATE SIDEBAR
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="layout">
      {/* 🔥 SIDEBAR (DIKIRIM STATE) */}
      <Sidebar sidebarOpen={sidebarOpen} />

      {/* 🔥 MAIN AUTO ADJUST */}
      <div className={`main ${sidebarOpen ? "" : "full"}`}>
        
        {/* 🔥 NAVBAR KIRIM TOGGLE FUNCTION */}
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <h2>Selamat datang, Admin!</h2>
        <p>Kelola produk toko elektronik Anda dengan mudah.</p>

        <div className="cards">
          {/* ✅ TIDAK DIUBAH */}
          <StatCard title="Total Produk" value="128" subtitle="Semua produk" />
          <StatCard title="Produk Tersedia" value="112" subtitle="Stok > 0" />
          <StatCard title="Stok Habis" value="16" subtitle="Stok = 0" />
          <StatCard title="Produk Baru" value="8" subtitle="7 hari" />
        </div>

        <ProductTable />
      </div>
    </div>
  );
}