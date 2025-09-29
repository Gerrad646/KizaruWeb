// src/components/admin/Header.jsx
import { UserCircle, LogOut } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Header({ setSidebarOpen }) {
  const { adminUser, logout } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <button className="md:hidden p-2 border rounded text-gray-600" onClick={() => setSidebarOpen(true)}>☰</button>
      <h1 className="text-xl font-semibold text-gray-800 hidden md:block">Admin Panel</h1>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">{adminUser?.nickname}</span>
          <UserCircle size={28} className="text-gray-600" />
        </div>
        <button onClick={handleLogout} className="text-gray-600 hover:text-red-500" title="Logout">
          <LogOut size={22} />
        </button>
      </div>
    </header>
  );
}