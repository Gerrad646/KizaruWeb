// src/components/Navbar.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Heart, UserCircle } from 'lucide-react'; // <-- Tambahkan UserCircle
import { useCart } from '../context/CartContext.jsx';
import { motion, AnimatePresence } from 'framer-motion';

function Navbar({ searchTerm, setSearchTerm }) {
  const { cartItems, favorites } = useCart();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-[#111]/80 backdrop-blur-lg sticky top-0 z-40 border-b border-gray-900">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-3xl font-heading text-kizaru-yellow uppercase">KIZARU</Link>
        <div className="hidden md:flex items-center gap-8 font-semibold text-gray-300 font-body">
          <Link to="/new-arrivals" className="hover:text-white transition-colors">New</Link>
          <Link to="/catalog" className="hover:text-white transition-colors">Shop</Link>
          <Link to="/sale" className="text-red-500 hover:text-red-400 transition-colors font-bold">SALE</Link>
          <Link to="/dummy" className="hover:text-white transition-colors">About</Link>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white border border-gray-300 text-black rounded-full py-2 pl-12 pr-4 w-40 md:w-64 focus:ring-2 focus:ring-kizaru-yellow focus:border-kizaru-yellow focus:outline-none transition-all font-body placeholder:text-gray-500"
            />
          </div>
          <div className="flex items-center gap-4 text-gray-300">
            {/* --- Tombol Admin Ditambahkan Di Sini --- */}
            <Link to="/admin" className="hover:text-white transition-colors" title="Admin Panel">
              <UserCircle />
            </Link>
            <Link to="/favorites" className="relative hover:text-white transition-colors" title="Favorites">
              <Heart />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-kizaru-yellow rounded-full h-2 w-2"></span>
              )}
            </Link>
            <Link to="/cart" className="relative hover:text-white transition-colors" title="Shopping Cart">
              <ShoppingCart size={28} />
              <AnimatePresence>
              {totalItems > 0 && (
                  <motion.span
                      key={totalItems}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-[#111]"
                  >
                      {totalItems}
                  </motion.span>
              )}
              </AnimatePresence>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
export default Navbar;