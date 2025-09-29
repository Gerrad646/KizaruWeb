import React from 'react';
import ProductCard from './ProductCard.jsx';

function Recommendations({ allProducts, currentProductId }) {
  const recommendedProducts = allProducts
    .filter(p => p.id !== currentProductId)
    .slice(0, 4);

  return (
    <section className="mt-16 lg:mt-24">
      <h2 className="text-3xl font-heading text-white mb-6 uppercase">You Might Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendedProducts.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}

export default Recommendations;

