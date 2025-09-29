import React from 'react';

function FilterSidebar({ filters, setFilters }) {
  const categories = ['All', 'Baju', 'Celana', 'Sepatu', 'Jaket', 'Aksesoris'];
  const genders = ['All', 'Pria', 'Wanita', 'Unisex'];

  const handleFilterChange = (type, value) => {
    setFilters(prev => ({ ...prev, [type]: value }));
  };

  return (
    <aside className="w-full lg:w-64 space-y-8 font-body">
      <div>
        <h3 className="font-bold text-white mb-4 uppercase tracking-wider">Gender</h3>
        <ul className="space-y-2">
          {genders.map(g => (
            <li key={g}>
              <button onClick={() => handleFilterChange('gender', g)} className={`w-full text-left transition-colors ${filters.gender === g ? 'text-[#f4e60b] font-bold' : 'text-gray-400 hover:text-white'}`}>
                {g}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-bold text-white mb-4 uppercase tracking-wider">Category</h3>
        <ul className="space-y-2">
          {categories.map(c => (
            <li key={c}>
              <button onClick={() => handleFilterChange('category', c)} className={`w-full text-left transition-colors ${filters.category === c ? 'text-[#f4e60b] font-bold' : 'text-gray-400 hover:text-white'}`}>
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default FilterSidebar;

