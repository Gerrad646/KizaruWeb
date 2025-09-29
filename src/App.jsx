// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layouts & Proteksi
import MainLayout from './layouts/MainLayout.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import ProtectedRoute from './components/admin/ProtectedRoute.jsx';

// Front Pages
import Dashboard from './pages/frontpages/Dashboard.jsx';
import Catalog from './pages/frontpages/Catalog.jsx';
import ProductDetail from './pages/frontpages/ProductDetail.jsx';
import Cart from './pages/frontpages/Cart.jsx';
import Checkout from './pages/frontpages/Checkout.jsx';
import OrderConfirmation from './pages/frontpages/OrderConfirmation.jsx';
import Favorites from './pages/frontpages/Favorites.jsx';
import Sale from './pages/frontpages/Sale.jsx';
import NewArrivals from './pages/frontpages/NewArrivals.jsx';
import DummyPage from './pages/frontpages/DummyPage.jsx';

// Admin Pages
import LoginPage from './pages/adminpages/LoginPage.jsx';
import AdminDashboard from './pages/adminpages/AdminDashboard.jsx';
import AboutPage from './pages/adminpages/AboutPage.jsx';
import ManageProducts from './pages/adminpages/ManageProducts.jsx';
import ProductForm from './pages/adminpages/ProductForm.jsx';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rute untuk Pengguna Umum (Frontpage) */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="catalog" element={<Catalog />} />
          <Route path="sale" element={<Sale />} />
          <Route path="new-arrivals" element={<NewArrivals />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order-confirmation" element={<OrderConfirmation />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="dummy" element={<DummyPage />} />
        </Route>

        {/* Rute untuk Admin */}
        <Route path="/admin/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<ManageProducts />} />
            <Route path="products/add" element={<ProductForm />} />
            <Route path="products/edit/:id" element={<ProductForm />} />
            <Route path="about" element={<AboutPage />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;