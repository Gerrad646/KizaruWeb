// src/components/admin/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const ProtectedRoute = () => {
  const { adminUser } = useCart();

  // Jika tidak ada user yang login, arahkan ke halaman login
  if (!adminUser) {
    return <Navigate to="/admin/login" />;
  }

  // Jika sudah login, izinkan akses ke halaman admin
  return <Outlet />;
};

export default ProtectedRoute;