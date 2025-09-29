import React from 'react';
import { useCart } from '../../context/CartContext.jsx';
import ProductCard from '../../components/ProductCard.jsx';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Favorites() {
  const { favorites } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="container mx-auto px-6 py-12"
    >
      <h1 className="text-4xl font-heading text-white mb-8 uppercase">My Favorites</h1>
      {favorites.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border border-dashed border-gray-700 rounded-2xl">
          <h2 className="text-2xl font-heading text-white">No Favorites Yet</h2>
          <p className="text-gray-500 mt-2 font-body">Click the heart icon on any product to save it here.</p>
          <Link to="/catalog" className="mt-6 inline-block bg-kizaru-yellow text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors font-body">
            Discover Products
          </Link>
        </div>
      )}
    </motion.div>
  );
}

export default Favorites;