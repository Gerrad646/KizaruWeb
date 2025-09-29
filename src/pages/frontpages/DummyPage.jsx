import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function DummyPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="text-center py-20 container mx-auto"
    >
      <h1 className="text-4xl font-heading text-white mb-4">Page Under Construction</h1>
      <p className="text-gray-400 mb-8 font-body">This page is coming soon. Stay tuned for updates!</p>
      <Link 
        to="/" 
        className="mt-6 inline-block bg-[#f4e60b] text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors"
      >
        Back to Home
      </Link>
    </motion.div>
  );
}

export default DummyPage;

