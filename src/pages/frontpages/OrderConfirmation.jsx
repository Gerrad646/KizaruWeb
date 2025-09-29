import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

function OrderConfirmation() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="text-center py-20 container mx-auto"
    >
      <CheckCircle size={80} className="mx-auto text-green-500" />
      <h1 className="text-4xl font-heading text-white mt-6 mb-4">Thank You For Your Order!</h1>
      <p className="text-gray-400 mb-8 font-body">Your payment was successful. A confirmation has been sent to your email.</p>
      <Link to="/" className="mt-6 inline-block bg-[#f4e60b] text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors font-body">
        Continue Shopping
      </Link>
    </motion.div>
  );
}

export default OrderConfirmation;

