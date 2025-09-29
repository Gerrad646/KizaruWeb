// src/pages/frontpages/Dashboard.jsx

import React from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import HeroCarousel from '../../components/HeroCarousel.jsx';
import ProductCard from '../../components/ProductCard.jsx';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function Dashboard() {
  const { productsForPage } = useOutletContext();
  const newArrivals = productsForPage ? productsForPage.filter(p => !p.originalPrice).slice(0, 4) : [];
  const saleProducts = productsForPage ? productsForPage.filter(p => p.originalPrice).slice(0, 4) : [];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroCarousel />
      <div className="container mx-auto px-6 my-16 lg:my-24 space-y-20">
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-heading text-white uppercase">New Arrivals</h2>
            {/* --- PERBAIKI LINK INI --- */}
            <Link to="/new-arrivals" className="flex items-center gap-2 text-kizaru-yellow font-semibold font-body">
              View All <ArrowRight size={20} />
            </Link>
          </div>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {newArrivals.map(product => (
              <motion.div key={product.id}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </section>
        
        {saleProducts.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-heading text-white uppercase">On Sale</h2>
              {/* --- PERBAIKI LINK INI --- */}
              <Link to="/sale" className="flex items-center gap-2 text-kizaru-yellow font-semibold font-body">
                View All <ArrowRight size={20} />
              </Link>
            </div>
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {saleProducts.map(product => (
                <motion.div key={product.id}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}
      </div>
    </motion.div>
  );
}

export default Dashboard;