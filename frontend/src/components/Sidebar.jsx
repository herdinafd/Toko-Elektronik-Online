import { LayoutDashboard, Box, PlusSquare, LogOut } from "lucide-react";

export default function Sidebar({ sidebarOpen }) {
  return (
    <div className={`sidebar ${sidebarOpen ? "" : "close"}`}>
      <div className="logo">
        {/* TEXT HILANG SAAT COLLAPSE */}
        {sidebarOpen && <h2>ElectroShop</h2>}
        {sidebarOpen && <span>Admin Panel</span>}
      </div>

      <ul>
        <li className="active">
          <LayoutDashboard size={18} />
          {sidebarOpen && <span>Dashboard</span>}
        </li>

        <li>
          <Box size={18} />
          {sidebarOpen && <span>Semua Produk</span>}
        </li>

        <li>
          <PlusSquare size={18} />
          {sidebarOpen && <span>Tambah Produk</span>}
        </li>
      </ul>

      <div className="logout">
        <LogOut size={18} />
        {sidebarOpen && <span>Logout</span>}
      </div>
    </div>
  );
}