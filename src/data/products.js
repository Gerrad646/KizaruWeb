// src/data/products.js
import velocityTee from '../assets/T1.jpeg';
import signatureHoodie from '../assets/T2.jpeg';
import cyberneticLongsleeve from '../assets/T3.jpeg';
import cosplay1 from '../assets/T4.jpeg';
import cosplay2 from '../assets/T5.jpeg';
import cosplay3 from '../assets/T6.jpeg';
import Bottom1 from '../assets/C1.jpeg';
import Bottom2 from '../assets/C2.jpeg';
import Shoe1 from '../assets/S1.jpeg';
import Shoe2 from '../assets/S2.jpeg';
import Cover1 from '../assets/J1.jpeg';
import Cover2 from '../assets/J2.jpeg';
import Acs1 from '../assets/W1.jpeg';
import Acs2 from '../assets/W2.jpeg';
import Acs3 from '../assets/W3.jpeg';

// --- Kategori: Baju ---
const baju = [
    { id: 1, name: 'Kizaru "Velocity" Tee', price: 250000, category: 'Baju', gender: 'Pria', image: velocityTee, description: 'Premium cotton tee for maximum comfort and style.', designer: 'Kizaru Studio' },
    { id: 2, name: 'Admiral Signature Hoodie', price: 450000, originalPrice: 550000, category: 'Baju', gender: 'Pria', image: signatureHoodie, description: 'Heavyweight fleece hoodie with embroidered details.', designer: 'Kizaru Studio', saleEndDate: '2025-10-20T23:59:59' },
    { id: 7, name: 'Aura Flowy Blouse', price: 310000, category: 'Baju', gender: 'Wanita', image: cosplay1 , description: 'A light and flowy blouse for a chic look.', designer: 'Kizaru Woman' },
    { id: 9, name: 'Cybernetic Dreams Longsleeve', price: 285000, category: 'Baju', gender: 'Unisex', image: cyberneticLongsleeve, description: 'Futuristic design on a soft cotton longsleeve.', designer: 'Kizaru Art' },
    { id: 10, name: 'Classic Pocket Tee', price: 210000, originalPrice: 250000, category: 'Baju', gender: 'Wanita', image: cosplay3 , description: 'A simple and timeless pocket tee.', designer: 'Kizaru Studio', saleEndDate: '2025-11-01T23:59:59' },
    { id: 14, name: 'Sakura Blossom Tee', price: 265000, category: 'Baju', gender: 'Wanita', image: cosplay2 , description: 'Elegant sakura design on a premium tee.', designer: 'Kizaru Woman' },
];

// --- Kategori: Celana ---
const celana = [
    { id: 4, name: 'Urban Explorer Cargo', price: 420000, category: 'Celana', gender: 'Pria', image: Bottom1 , description: 'Durable and stylish cargo pants.', designer: 'Kizaru Art' },
    { id: 5, name: 'Sacred Jewel Trackpants', price: 375000, originalPrice: 425000, category: 'Celana', gender: 'Wanita', image: Bottom2 , description: 'Comfortable and stylish trackpants.', designer: 'Kizaru Woman', saleEndDate: '2025-10-15T23:59:59' },
];

// --- Kategori: Sepatu ---
const sepatu = [
    { id: 6, name: 'Kizaru Type-01 Sneakers', price: 850000, originalPrice: 975000, category: 'Sepatu', gender: 'Unisex', image: Shoe1, description: 'High-performance lifestyle sneakers.', designer: 'Kizaru Kicks', saleEndDate: '2025-10-25T23:59:59' },
    { id: 11, name: 'Kizaru Retro Runner', price: 760000, category: 'Sepatu', gender: 'Unisex', image: Shoe2, description: 'Vintage-inspired runners for everyday wear.', designer: 'Kizaru Kicks' },
];

// --- Kategori: Jaket ---
const jaket = [
    { id: 8, name: 'Flashpoint Windbreaker', price: 525000, category: 'Jaket', gender: 'Unisex', image: Cover2, description: 'Lightweight and water-resistant windbreaker jacket.', designer: 'Kizaru Studio' },
    { id: 15, name: 'Ronin Denim Jacket', price: 650000, originalPrice: 720000, category: 'Jaket', gender: 'Pria', image: Cover1, description: 'Classic denim jacket with a modern fit.', designer: 'Kizaru Studio', saleEndDate: '2025-10-30T23:59:59' },
];

// --- Kategori: Aksesoris ---
const aksesoris = [
    { id: 3, name: 'Kizaru Essential Wig', price: 180000, category: 'Aksesoris', gender: 'Wanita', image: Acs1, description: 'A classic Wig for any occasion.', designer: 'Kizaru Art' },
    { id: 12, name: 'Nomad Glasess', price: 480000, category: 'Aksesoris', gender: 'Unisex', image: Acs2, description: 'Durable Glasses for your daily adventures.', designer: 'Kizaru Art' },
    { id: 13, name: 'Kizaru Signature Earings', price: 95000, category: 'Aksesoris', gender: 'Unisex', image: Acs3, description: 'Comfortable earings with the Kizaru logo.', designer: 'Kizaru Studio' },
];


export const products = [ ...baju, ...celana, ...sepatu, ...jaket, ...aksesoris ];