import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { X, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-20 container mx-auto">
        <h1 className="text-4xl font-heading text-white mb-4">Your Cart is Empty</h1>
        <Link to="/catalog" className="mt-6 inline-block bg-kizaru-yellow text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors font-body">
            Start Shopping
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-heading text-white mb-8 uppercase">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(item => (
            <div key={item.cartId} className="flex items-start gap-4 bg-[#1c1c1c] p-4 rounded-2xl">
              <img src={item.image} alt={item.name} className="w-28 h-auto rounded-md object-cover"/>
              <div className="flex-grow font-body">
                <h2 className="font-semibold text-white">{item.name}</h2>
                {/* Diperbarui: Teks Size menjadi lebih terang */}
                <p className="text-sm text-gray-300">Size: {item.size}</p>
                <div className="flex items-center gap-4 mt-2">
                  <button onClick={() => updateQuantity(item.cartId, -1)} className="p-1 rounded-full bg-gray-700 hover:bg-gray-600"><Minus size={16}/></button>
                  <span className="font-semibold w-4 text-center text-white">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.cartId, 1)} className="p-1 rounded-full bg-gray-700 hover:bg-gray-600"><Plus size={16}/></button>
                </div>
              </div>
              <div className="text-right font-body">
                <p className="font-semibold text-lg text-white">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</p>
                <button onClick={() => removeFromCart(item.cartId)} className="text-gray-500 hover:text-red-500 mt-2"><X size={18}/></button>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-[#1c1c1c] p-6 rounded-2xl sticky top-28 font-body">
          <h2 className="text-2xl font-heading text-white mb-4 uppercase">Summary</h2>
          <div className="space-y-3 border-b border-gray-700 pb-3 mb-3">
            {/* Diperbarui: Teks Subtotal & Shipping menjadi lebih terang */}
            <div className="flex justify-between text-gray-200"><span>Subtotal</span><span>Rp {subtotal.toLocaleString('id-ID')}</span></div>
            <div className="flex justify-between text-gray-200"><span>Shipping</span><span>FREE</span></div>
          </div>
          <div className="flex justify-between text-white font-bold text-lg">
            <span>Total</span><span className="text-kizaru-yellow">Rp {subtotal.toLocaleString('id-ID')}</span>
          </div>
          <Link to="/checkout">
            {/* Diperbarui: Teks tombol menjadi hitam untuk kontras terbaik */}
            <button className="w-full mt-6 bg-kizaru-yellow text-black font-bold py-3 rounded-full hover:bg-yellow-400 transition-transform transform hover:scale-105">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default Cart;