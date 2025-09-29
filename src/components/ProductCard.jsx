// src/components/ProductCard.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Eye, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import CountdownTimer from './CountdownTimer.jsx';

// --- Komponen Modal (Tidak Berubah) ---
const QuickAddModal = ({ product, onClose }) => {
    const { addToCart } = useCart();
    const [selectedSize, setSelectedSize] = useState(null);
    const SIZES = ['S', 'M', 'L', 'XL'];
    const handleAddToCart = () => {
        if (!selectedSize) { alert('Please select a size.'); return; }
        addToCart(product, selectedSize, 1);
        alert(`${product.name} (Size: ${selectedSize}) added to cart!`);
        onClose();
    };
    return ( <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}> <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-[#1c1c1c] rounded-2xl p-6 w-full max-w-sm border border-gray-700" onClick={(e) => e.stopPropagation()}> <div className="flex justify-between items-start"> <h3 className="text-xl font-heading text-white mb-4">Select Size for<br/>{product.name}</h3> <button onClick={onClose} className="text-gray-400 hover:text-white"><X /></button> </div> <div className="flex flex-wrap gap-3 my-4"> {SIZES.map(size => ( <button key={size} onClick={() => setSelectedSize(size)} className={`w-14 h-14 flex items-center justify-center rounded-md font-semibold border-2 transition-colors ${selectedSize === size ? 'bg-white text-black border-white' : 'border-gray-600 text-white hover:border-white'}`}> {size} </button> ))} </div> <button onClick={handleAddToCart} className="w-full mt-4 bg-kizaru-yellow text-black font-bold py-3 rounded-full text-lg uppercase font-body"> Add to Cart </button> </motion.div> </motion.div> );
};
// --- Akhir Komponen Modal ---

function ProductCard({ product }) {
  const { favorites, toggleFavorite } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isFavorited = favorites.some(item => item.id === product.id);
  const isSale = product.originalPrice && product.originalPrice > product.price;

  const handleLike = (e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(product); };
  const handleOpenModal = (e) => { e.preventDefault(); e.stopPropagation(); setIsModalOpen(true); };

  return (
    <>
      <div className="group cursor-pointer relative rounded-lg overflow-hidden">
        <button onClick={handleLike} className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/50 backdrop-blur-sm text-white hover:text-red-500 transition-colors" aria-label="Like this product">
          <Heart size={20} className={`transition-all ${isFavorited ? 'fill-red-500 text-red-500' : 'fill-none'}`} />
        </button>
        
        {isSale && <div className="absolute top-3 left-3 z-20 bg-red-600 text-white text-xs font-bold uppercase px-2 py-1 rounded">Sale</div>}
        
        <Link to={`/product/${product.id}`}>
          <div className="bg-[#1c1c1c] relative">
            <img src={product.image} alt={product.name} className="w-full h-auto aspect-square object-cover transition-transform duration-300 group-hover:scale-105"/>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <div>
                <h3 className="font-semibold text-white text-lg font-body truncate">{product.name}</h3>
                <div className="mt-2 flex items-baseline justify-between font-body">
                  <div className="flex items-baseline gap-2">
                    <p className="text-lg font-bold text-kizaru-yellow">Rp {product.price.toLocaleString('id-ID')}</p>
                    {isSale && <p className="text-sm text-gray-400 line-through">Rp {product.originalPrice.toLocaleString('id-ID')}</p>}
                  </div>
                  <button onClick={handleOpenModal} className="bg-white text-black p-2 rounded-full" aria-label="Quick Add">
                    <ShoppingCart size={18} />
                  </button>
                </div>
                 {/* PERBAIKAN: Pindahkan CountdownTimer ke sini */}
                {product.saleEndDate && <div className="mt-3"><CountdownTimer expiryDate={product.saleEndDate} /></div>}
              </div>
            </div>
          </div>
        </Link>
      </div>
      <AnimatePresence>
        {isModalOpen && <QuickAddModal product={product} onClose={() => setIsModalOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
export default ProductCard;