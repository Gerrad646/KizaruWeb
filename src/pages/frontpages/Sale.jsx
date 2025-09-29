// src/pages/frontpages/Sale.jsx

import React, { useState, useMemo } from 'react';
import { useOutletContext, useLocation } from 'react-router-dom';
import ProductCard from '../../components/ProductCard.jsx';
import FilterSidebar from '../../components/FilterSidebar.jsx'; // Impor Sidebar
import { motion } from 'framer-motion';

function useQuery() { return new URLSearchParams(useLocation().search); }

function Sale() {
  const { productsForPage } = useOutletContext();
  const query = useQuery();

  const [filters, setFilters] = useState({
    gender: query.get('gender') || 'All',
    category: query.get('category') || 'All'
  });

  const saleProducts = useMemo(() => {
    if (!productsForPage) return [];
    return productsForPage.filter(p => p.originalPrice && p.originalPrice > p.price);
  }, [productsForPage]);

  const filteredSaleProducts = useMemo(() => {
    return saleProducts.filter(p => {
      const genderMatch = filters.gender === 'All' || p.gender === filters.gender || p.gender === 'Unisex';
      const categoryMatch = filters.category === 'All' || p.category === filters.category;
      return genderMatch && categoryMatch;
    });
  }, [saleProducts, filters]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-heading text-red-500 uppercase tracking-wider">ON SALE</h1>
          <p className="text-gray-400 mt-2 font-body">Special prices on your favorite items. Grab them while they last!</p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-12">
            <FilterSidebar filters={filters} setFilters={setFilters} />
            <div className="flex-1">
                {filteredSaleProducts.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {filteredSaleProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 border border-dashed border-gray-700 rounded-2xl">
                    <h2 className="text-2xl font-heading text-white">No Sale Products Found</h2>
                    <p className="text-gray-500 mt-2 font-body">Try adjusting your filters.</p>
                  </div>
                )}
            </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Sale;