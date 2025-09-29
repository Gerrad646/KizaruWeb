import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

// Daftar opsi untuk dropdown
const CATEGORIES = ['Baju', 'Celana', 'Sepatu', 'Jaket', 'Aksesoris'];
const GENDERS = ['Pria', 'Wanita', 'Unisex'];

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allProducts, addProduct, updateProduct } = useCart();
  
  // State awal untuk produk baru
  const [product, setProduct] = useState({
    name: '',
    category: CATEGORIES[0], // Default ke 'Baju'
    gender: GENDERS[0], // Default ke 'Pria'
    price: '',
    image: '',
    description: '',
    designer: '',
    originalPrice: '',
    saleEndDate: ''
  });

  const isEditing = id !== undefined;

  useEffect(() => {
    if (isEditing) {
      const existingProduct = allProducts.find(p => p.id === parseInt(id));
      if (existingProduct) {
        const formattedProduct = {
          ...existingProduct,
          saleEndDate: existingProduct.saleEndDate ? existingProduct.saleEndDate.slice(0, 16) : ''
        };
        setProduct(formattedProduct);
      }
    }
  }, [id, allProducts, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: value }));
  };
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProduct(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      ...product,
      price: parseFloat(product.price) || 0,
      originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : null,
      saleEndDate: product.saleEndDate ? new Date(product.saleEndDate).toISOString() : null
    };
    if (isEditing) {
      updateProduct(productData);
    } else {
      addProduct(productData);
    }
    navigate('/admin/products');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">{isEditing ? 'Edit Product' : 'Add New Product'}</h1>
        <Link to="/admin/products" className="text-sm text-gray-600 hover:text-blue-600">
          &larr; Back to Products
        </Link>
      </div>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
        <div><label className="block font-semibold">Name</label><input type="text" name="name" value={product.name} onChange={handleChange} className="w-full p-2 border rounded mt-1" required/></div>
        
        {/* --- PERUBAHAN: Input Kategori dan Gender --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold">Category</label>
            <select name="category" value={product.category} onChange={handleChange} className="w-full p-2 border rounded mt-1 bg-white">
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-semibold">Gender</label>
            <select name="gender" value={product.gender} onChange={handleChange} className="w-full p-2 border rounded mt-1 bg-white">
              {GENDERS.map(gen => <option key={gen} value={gen}>{gen}</option>)}
            </select>
          </div>
        </div>
        
        <div><label className="block font-semibold">Designer</label><input type="text" name="designer" value={product.designer} onChange={handleChange} className="w-full p-2 border rounded mt-1"/></div>
        <div>
          <label className="block font-semibold">Product Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} className="w-full p-2 border rounded mt-1"/>
          {product.image && <img src={product.image} alt="Preview" className="mt-4 w-32 h-32 object-cover rounded-lg"/>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block font-semibold">Price</label><input type="number" name="price" value={product.price} onChange={handleChange} className="w-full p-2 border rounded mt-1" required/></div>
          <div><label className="block font-semibold">Original Price (for sale)</label><input type="number" name="originalPrice" value={product.originalPrice || ''} onChange={handleChange} className="w-full p-2 border rounded mt-1"/></div>
        </div>
        <div>
          <label className="block font-semibold">Sale End Date</label>
          <input type="datetime-local" name="saleEndDate" value={product.saleEndDate || ''} onChange={handleChange} className="w-full p-2 border rounded mt-1"/>
        </div>
        <div><label className="block font-semibold">Description</label><textarea name="description" value={product.description} onChange={handleChange} className="w-full p-2 border rounded mt-1 h-24"></textarea></div>
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          {isEditing ? 'Update Product' : 'Save Product'}
        </button>
      </form>
    </div>
  );
}