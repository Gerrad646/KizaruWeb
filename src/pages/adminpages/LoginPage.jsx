// src/pages/adminpages/LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate, Link } from 'react-router-dom'; // Impor Link

export default function LoginPage() {
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const { login, adminUser, authError, loading } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (adminUser) {
      navigate('/admin/dashboard');
    }
  }, [adminUser, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    login(nickname, password);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center mb-6">Admin Login</h1>
        <form onSubmit={handleSubmit}>
          {/* ... form input tidak berubah ... */}
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Nickname</label>
            <input type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} className="w-full p-2 border rounded" required />
          </div>
          <div className="mb-6">
            <label className="block mb-1 font-semibold">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border rounded" required />
          </div>
          {authError && <p className="text-red-500 text-center mb-4">{authError}</p>}
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        {/* --- LINK BARU DITAMBAHKAN DI SINI --- */}
        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-gray-600 hover:text-blue-600">
            &larr; Back to Store
          </Link>
        </div>
      </div>
    </div>
  );
}