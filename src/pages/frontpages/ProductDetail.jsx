import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import Recommendations from '../../components/Recommendations.jsx';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

function ProductDetail() {
  const { allProducts, addToCart } = useCart();
  const { id } = useParams();
  
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  
  const product = Array.isArray(allProducts) ? allProducts.find(p => p.id === parseInt(id)) : null;
  const SIZES = ['S', 'M', 'L', 'XL'];

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size.');
      return;
    }
    setError('');
    addToCart(product, selectedSize, quantity);
    alert(`${product.name} (Size: ${selectedSize}) x${quantity} added to cart!`);
  };

  if (!product) { 
    return (
        <div className="text-center py-20 text-white">
            <h1 className="text-2xl font-bold">Product not found.</h1>
            <Link to="/catalog" className="mt-4 text-kizaru-yellow hover:underline">
                Back to Catalog
            </Link>
        </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="bg-[#1c1c1c] rounded-lg p-4">
            <img src={product.image} alt={product.name} className="w-full rounded-md object-cover" />
          </div>
          <div className="sticky top-28">
            <h1 className="text-4xl lg:text-5xl font-heading text-white uppercase">{product.name}</h1>
            <div className="inline-block bg-gray-800 text-gray-300 text-sm font-semibold px-3 py-1 rounded-full mt-3">
              by {product.designer}
            </div>

            <p className="text-3xl font-semibold text-kizaru-yellow my-4 font-body">Rp {product.price.toLocaleString('id-ID')}</p>
            <p className="text-gray-400 leading-relaxed mb-6 font-body">{product.description}</p>
            
            <hr className="border-gray-800 my-6" />

            <div className="flex flex-col md:flex-row gap-8 font-body">
              <div className="flex-1">
                <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wider">Select Size</h3>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map(size => (
                    <button key={size} onClick={() => {setSelectedSize(size); setError('');}} className={`w-12 h-12 flex items-center justify-center rounded-md font-semibold border-2 transition-colors ${selectedSize === size ? 'bg-white text-black border-white' : 'border-gray-700 text-white hover:border-white'}`}>
                      {size}
                    </button>
                  ))}
                </div>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wider">Quantity</h3>
                <div className="flex items-center gap-4">
                  {/* --- PERUBAHAN DI SINI --- */}
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))} 
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-black border border-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    <Minus size={16}/>
                  </button>
                  <span className="font-semibold text-xl w-8 text-center text-white">{quantity}</span>
                  {/* --- DAN DI SINI --- */}
                  <button 
                    onClick={() => setQuantity(q => q + 1)} 
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-black border border-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    <Plus size={16}/>
                  </button>
                </div>
              </div>
            </div>

            <motion.button whileTap={{ scale: 0.95 }} onClick={handleAddToCart} className="w-full mt-8 bg-kizaru-yellow text-black font-bold py-4 px-8 rounded-full text-lg uppercase font-body hover:bg-yellow-400 transition-colors">Add to Cart</motion.button>
          </div>
        </div>
        <Recommendations allProducts={allProducts} currentProductId={product.id} />
      </div>
    </motion.div>
  );
}
export default ProductDetail;