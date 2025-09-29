// src/layouts/MainLayout.jsx
import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext.jsx'; // Impor useCart

function MainLayout() {
  const { allProducts } = useCart(); // Ambil produk dari context
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();

  const filteredProducts = allProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#111] flex flex-col min-h-screen">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Outlet key={location.pathname} context={{ productsForPage: filteredProducts }} />
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
export default MainLayout;