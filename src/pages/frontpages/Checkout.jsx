import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { motion } from 'framer-motion';

function Checkout() {
    const [paymentMethod, setPaymentMethod] = useState('');
    const { clearCart } = useCart();
    const navigate = useNavigate();
    const paymentOptions = ['Virtual Account', 'Credit Card', 'E-Wallet'];

    const handlePayment = () => {
        if (!paymentMethod) {
            alert('Please select a payment method.');
            return;
        }
        clearCart();
        navigate('/order-confirmation');
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="container mx-auto px-6 py-12 max-w-4xl">
            <h1 className="text-4xl font-heading text-center text-white mb-8 uppercase">Checkout</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-[#1c1c1c] p-6 rounded-2xl">
                    <h2 className="text-xl font-heading text-white mb-4">Shipping Information</h2>
                    <form className="space-y-4 font-body">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-200">Full Name</label>
                            {/* --- PERUBAHAN DI SINI --- */}
                            <input type="text" id="name" className="mt-1 block w-full bg-white border-gray-300 text-black rounded-md p-3 focus:ring-kizaru-yellow focus:border-kizaru-yellow" />
                        </div>
                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-gray-200">Address</label>
                            {/* --- PERUBAHAN DI SINI --- */}
                            <input type="text" id="address" className="mt-1 block w-full bg-white border-gray-300 text-black rounded-md p-3 focus:ring-kizaru-yellow focus:border-kizaru-yellow" />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-200">Phone Number</label>
                            {/* --- PERUBAHAN DI SINI --- */}
                            <input type="text" id="phone" className="mt-1 block w-full bg-white border-gray-300 text-black rounded-md p-3 focus:ring-kizaru-yellow focus:border-kizaru-yellow" />
                        </div>
                    </form>
                </div>
                <div className="bg-[#1c1c1c] p-6 rounded-2xl font-body">
                    <h2 className="text-xl font-heading text-white mb-4">Payment Method</h2>
                    <div className="space-y-2">
                        {paymentOptions.map(method => (
                            <button key={method} onClick={() => setPaymentMethod(method)} className={`w-full text-left p-3 rounded-md border-2 transition-all duration-200 ease-in-out transform hover:scale-[1.02] ${paymentMethod === method ? 'bg-gray-700 border-kizaru-yellow' : 'bg-gray-800 border-gray-600 hover:border-gray-500'}`}>
                                {method}
                            </button>
                        ))}
                    </div>
                    <div className="mt-6">
                       <button onClick={handlePayment} className="w-full bg-kizaru-yellow text-black font-bold py-3 rounded-full text-lg hover:bg-yellow-400 transition-transform transform hover:scale-105">
                         Confirm and Pay
                       </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
export default Checkout;