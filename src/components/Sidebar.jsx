// src/components/Sidebar.jsx
import { Link, useLocation } from "react-router-dom";
import { ExternalLink } from "lucide-react"; // Impor ikon

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  const handleLinkClick = () => { if (sidebarOpen) { setSidebarOpen(false); } };
  
  const linkClasses = (path) => 
    `block p-2 rounded-lg transition-colors ${location.pathname === path ? 'bg-blue-600 text-white' : 'hover:bg-gray-200'}`;

  return (
    <div className={`${sidebarOpen ? "block" : "hidden"} fixed md:relative z-20 md:block w-64 bg-white shadow-md h-full`}>
      <div className="p-4 font-bold text-xl">My Admin</div>
      <nav className="flex flex-col p-4 space-y-2">
        {/* --- LINK BARU DITAMBAHKAN DI SINI --- */}
        <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2 text-gray-600 hover:bg-gray-200 rounded-lg">
          <ExternalLink size={16} /> View Site
        </a>
        <div className="border-t my-2"></div>
        <Link to="/admin/dashboard" className={linkClasses("/admin/dashboard")} onClick={handleLinkClick}>Dashboard</Link>
        <Link to="/admin/products" className={linkClasses("/admin/products")} onClick={handleLinkClick}>Products</Link>
        <Link to="/admin/about" className={linkClasses("/admin/about")} onClick={handleLinkClick}>About</Link>
      </nav>
    </div>
  );
}