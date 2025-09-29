import React, { useState, useMemo } from 'react';
import { useOutletContext, useLocation } from 'react-router-dom';
import ProductCard from '../../components/ProductCard.jsx';
import FilterSidebar from '../../components/FilterSidebar.jsx';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

function useQuery() { return new URLSearchParams(useLocation().search); }

// Container variant for staggering children animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

// Child item variant
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

function Catalog() {
  const { productsForPage } = useOutletContext();
  const query = useQuery();

  const [filters, setFilters] = useState({
    gender: query.get('gender') || 'All',
    category: query.get('category') || 'All'
  });
  
  const [sortBy, setSortBy] = useState('default');

  const filteredProducts = useMemo(() => {
    if (!productsForPage) return [];

    // Apply filters first
    const filtered = productsForPage.filter(p => {
      const genderMatch = filters.gender === 'All' || p.gender === filters.gender || p.gender === 'Unisex';
      const categoryMatch = filters.category === 'All' || p.category === filters.category;
      return genderMatch && categoryMatch;
    });

    // Then, apply sorting
    switch (sortBy) {
      case 'price-asc':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return filtered.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return filtered.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return filtered;
    }
  }, [productsForPage, filters, sortBy]);
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
        <FilterSidebar filters={filters} setFilters={setFilters} />
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-4xl font-heading text-white uppercase">The Collection</h1>
              <p className="text-gray-400 mt-2 font-body">{filteredProducts.length} Products Found</p>
            </div>
            <div className="relative font-body">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-[#1c1c1c] border border-gray-700 text-white rounded-md py-2 pl-4 pr-10 focus:ring-1 focus:ring-kizaru-yellow focus:outline-none cursor-pointer"
              >
                <option value="default">Default Sorting</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A-Z</option>
              </select>
              <ChevronDown size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredProducts.map(product => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-20 border border-dashed border-gray-700 rounded-2xl">
              <h2 className="text-2xl font-heading text-white">No Products Found</h2>
              <p className="text-gray-500 mt-2 font-body">Try adjusting your filters or search term.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default Catalog;