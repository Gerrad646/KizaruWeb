import React, { createContext, useState, useContext, useEffect } from 'react';
import { products as initialProducts } from '../data/products.js';
import { loginWithCredentials } from '../api/auth.js';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  // --- PERUBAHAN 1: Memuat data produk dari localStorage saat pertama kali dibuka ---
  const [allProducts, setAllProducts] = useState(() => {
    try {
      const savedProducts = localStorage.getItem('kizaru-products');
      return savedProducts ? JSON.parse(savedProducts) : initialProducts;
    } catch (error) {
      console.error("Failed to parse products from localStorage", error);
      return initialProducts;
    }
  });

  // --- PERUBAHAN 2: Menyimpan data produk ke localStorage setiap kali ada perubahan ---
  useEffect(() => {
    try {
      localStorage.setItem('kizaru-products', JSON.stringify(allProducts));
    } catch (error) {
      console.error("Failed to save products to localStorage", error);
    }
  }, [allProducts]);

  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [adminUser, setAdminUser] = useState(null);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  // --- FUNGSI MANAJEMEN PRODUK ---
  const addProduct = (newProduct) => {
    setAllProducts(prev => [...prev, { ...newProduct, id: Date.now() }]);
  };
  const updateProduct = (updatedProduct) => {
    setAllProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };
  const deleteProduct = (productId) => {
    setAllProducts(prev => prev.filter(p => p.id !== productId));
  };

  // --- FUNGSI KERANJANG (Logika Lengkap) ---
  const addToCart = (product, size, quantity) => {
    setCartItems(prevItems => {
      const cartItemId = product.id + '-' + size;
      const existingItem = prevItems.find(item => item.cartId === cartItemId);
      if (existingItem) {
        return prevItems.map(item =>
          item.cartId === cartItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevItems, { ...product, size, quantity, cartId: cartItemId }];
    });
  };
  const removeFromCart = (cartId) => {
    setCartItems(prevItems => prevItems.filter(item => item.cartId !== cartId));
  };
  const updateQuantity = (cartId, amount) => {
    setCartItems(prevItems =>
      prevItems.map(item => {
        if (item.cartId === cartId) {
          const newQuantity = item.quantity + amount;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      }).filter(item => item.quantity > 0)
    );
  };
  const clearCart = () => setCartItems([]);

  // --- FUNGSI FAVORIT (Logika Lengkap) ---
  const toggleFavorite = (product) => {
    setFavorites(prevFavorites => {
      const isFavorited = prevFavorites.find(item => item.id === product.id);
      if (isFavorited) {
        return prevFavorites.filter(item => item.id !== product.id);
      }
      return [...prevFavorites, product];
    });
  };

  // --- FUNGSI LOGIN & LOGOUT ---
  const login = async (nickname, password) => {
    setLoading(true);
    setAuthError('');
    try {
      const user = await loginWithCredentials(nickname, password);
      setAdminUser(user);
    } catch (error) {
      setAuthError(error);
    } finally {
      setLoading(false);
    }
  };
  const logout = () => {
    setAdminUser(null);
  };

  const value = { 
    cartItems, addToCart, removeFromCart, updateQuantity, clearCart,
    favorites, toggleFavorite,
    allProducts, addProduct, updateProduct, deleteProduct,
    adminUser, login, logout, authError, loading
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};