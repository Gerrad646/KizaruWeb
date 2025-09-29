import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Catalog({ products }) {
  const [showingSaleItems, setShowingSaleItems] = useState(false);
  const { addToCart } = useCart();

  // Filter sale products
  const saleProducts = products.filter(product => product.discount > 0);
  
  // Display products based on showingSaleItems state
  const displayProducts = showingSaleItems ? saleProducts : products.slice(0, 4);

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-heading text-white">On Sale Items</h2>
        <button 
          onClick={() => setShowingSaleItems(!showingSaleItems)}
          className="flex items-center gap-2 text-kizaru-yellow hover:underline"
        >
          {showingSaleItems ? 'Show Preview' : `View All Sale Items (${saleProducts.length})`}
          {showingSaleItems ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={showingSaleItems ? 'sale' : 'preview'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {(showingSaleItems ? saleProducts : displayProducts).map((product) => (
            <motion.div
              key={product.id}
              layout
              className="bg-gray-800 rounded-lg p-4 shadow-lg"
            >
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg"
                />
                {product.discount > 0 && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    -{product.discount}%
                  </div>
                )}
              </div>
              <h3 className="text-white mt-4 font-medium">{product.name}</h3>
              <div className="flex items-center gap-2 mt-2">
                {product.discount > 0 && (
                  <span className="text-red-500 line-through">${product.price}</span>
                )}
                <span className={`${product.discount > 0 ? 'text-kizaru-yellow' : 'text-white'} font-bold`}>
                  ${(product.price * (1 - (product.discount || 0)/100)).toFixed(2)}
                </span>
              </div>
              <button
                onClick={() => addToCart(product)}
                className="mt-4 w-full bg-kizaru-yellow text-black py-2 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                Add to Cart
              </button>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default Catalog;