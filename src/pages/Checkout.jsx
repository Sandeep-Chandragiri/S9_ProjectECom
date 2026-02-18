import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { CreditCard, MapPin, Truck, ShieldCheck, Loader2, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const { placeOrder } = useOrder();
    const navigate = useNavigate();
    const total = getCartTotal();

    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [progressStep, setProgressStep] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('card');

    // Real form state
    const [formData, setFormData] = useState({
        fullName: user?.name || '',
        phone: user?.phone || '',
        address: user?.address || '',
        city: '',
        state: '',
        pincode: ''
    });

    const [errors, setErrors] = useState({});

    // Update form when user data loads
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                fullName: prev.fullName || user.name || '',
                phone: prev.phone || user.phone || '',
                address: prev.address || user.address || ''
            }));
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = "Name is required";
        if (!formData.phone.trim()) newErrors.phone = "Phone is required";
        else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = "Invalid phone number";
        if (!formData.address.trim()) newErrors.address = "Address is required";
        if (!formData.city.trim()) newErrors.city = "City is required";
        if (!formData.state.trim()) newErrors.state = "State is required";
        if (!formData.pincode.trim()) newErrors.pincode = "Pincode is required";
        else if (!/^\d{5,6}$/.test(formData.pincode)) newErrors.pincode = "Invalid pincode";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handlePlaceOrder = async () => {
        if (!validateForm()) {
            toast.error("Please fill all required fields correctly");
            return;
        }

        setLoading(true);

        // Progress Bar Simulation
        const steps = [
            { pct: 10, text: "Verifying details..." },
            { pct: 30, text: "Securely processing payment..." },
            { pct: 60, text: "Creating your order..." },
            { pct: 90, text: "Finalizing..." },
        ];

        for (const step of steps) {
            setProgress(step.pct);
            setProgressStep(step.text);
            await new Promise(resolve => setTimeout(resolve, 800));
        }

        setProgress(100);
        setProgressStep("Order Placed!");
        await new Promise(resolve => setTimeout(resolve, 500));

        const orderDetails = {
            items: cartItems,
            total: total * 1.1,
            paymentMethod: paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery',
            deliveryAddress: formData, // Saved full object
            userId: user?.id
        };

        const newOrder = placeOrder(orderDetails);
        clearCart();
        setLoading(false);
        toast.success("Order placed successfully! 🎉");
        navigate('/order-success', { state: { order: newOrder } });
    };

    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 relative">
            {/* Fake Progress Modal */}
            {loading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
                    <div className="glass-panel p-8 rounded-2xl max-w-sm w-full text-center border border-[#D4AF37]/30 shadow-[0_0_50px_rgba(212,175,55,0.2)]">
                        <div className="w-16 h-16 mx-auto mb-6 relative">
                            <div className="absolute inset-0 rounded-full border-4 border-[#2A2A2A]"></div>
                            <div className="absolute inset-0 rounded-full border-4 border-t-[#D4AF37] border-r-[#D4AF37] animate-spin"></div>
                            <Loader2 className="absolute inset-0 m-auto text-[#D4AF37] animate-pulse" size={32} />
                        </div>
                        <h2 className="text-xl font-bold text-white mb-2">Processing Order</h2>
                        <p className="text-gray-400 text-sm mb-6">{progressStep}</p>

                        <div className="w-full bg-[#2A2A2A] rounded-full h-2 overflow-hidden">
                            <div
                                className="bg-[#D4AF37] h-full transition-all duration-300 ease-out"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                        <p className="text-right text-[#D4AF37] text-xs font-mono mt-2">{progress}%</p>
                    </div>
                </div>
            )}

            <h1 className="text-3xl font-bold mb-8 pl-2 border-l-4 border-[#D4AF37] text-white">Checkout</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Column - Forms */}
                <div className="flex-1 space-y-6">
                    {/* Delivery Address */}
                    <div className="glass-panel p-6 rounded-2xl border border-[#2A2A2A]">
                        <div className="flex items-center gap-3 mb-6">
                            <MapPin className="text-[#D4AF37]" size={24} />
                            <h2 className="text-xl font-bold text-white">1. Delivery Address</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1 ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        className={`input-field w-full ${errors.fullName ? 'border-red-500' : ''}`}
                                        placeholder="Enter full name"
                                    />
                                    {errors.fullName && <p className="text-red-500 text-xs mt-1 ml-1">{errors.fullName}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1 ml-1">Phone Number</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={`input-field w-full ${errors.phone ? 'border-red-500' : ''}`}
                                        placeholder="10-digit mobile number"
                                        maxLength={10}
                                    />
                                    {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs text-gray-500 mb-1 ml-1">Address (House No, Building, Street)</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className={`input-field w-full ${errors.address ? 'border-red-500' : ''}`}
                                    placeholder="Enter full address"
                                />
                                {errors.address && <p className="text-red-500 text-xs mt-1 ml-1">{errors.address}</p>}
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1 ml-1">City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        className={`input-field w-full ${errors.city ? 'border-red-500' : ''}`}
                                        placeholder="City"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1 ml-1">State</label>
                                    <input
                                        type="text"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        className={`input-field w-full ${errors.state ? 'border-red-500' : ''}`}
                                        placeholder="State"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1 ml-1">Pincode</label>
                                    <input
                                        type="text"
                                        name="pincode"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                        className={`input-field w-full ${errors.pincode ? 'border-red-500' : ''}`}
                                        placeholder="ZIP Code"
                                        maxLength={6}
                                    />
                                </div>
                            </div>
                            {(errors.city || errors.state || errors.pincode) && (
                                <p className="text-red-500 text-xs ml-1">Please check city, state, or pincode</p>
                            )}
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="glass-panel p-6 rounded-2xl border border-[#2A2A2A]">
                        <div className="flex items-center gap-3 mb-6">
                            <CreditCard className="text-[#D4AF37]" size={24} />
                            <h2 className="text-xl font-bold text-white">2. Payment Method</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div
                                onClick={() => setPaymentMethod('card')}
                                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col items-center gap-2 ${paymentMethod === 'card' ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]' : 'bg-[#1A1A1A] border-[#2A2A2A] text-gray-400 hover:border-[#D4AF37]/50'}`}
                            >
                                <CreditCard size={28} />
                                <span className="font-medium">Card</span>
                            </div>
                            <div
                                onClick={() => setPaymentMethod('upi')}
                                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col items-center gap-2 ${paymentMethod === 'upi' ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]' : 'bg-[#1A1A1A] border-[#2A2A2A] text-gray-400 hover:border-[#D4AF37]/50'}`}
                            >
                                <ShieldCheck size={28} />
                                <span className="font-medium">UPI</span>
                            </div>
                            <div
                                onClick={() => setPaymentMethod('cod')}
                                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col items-center gap-2 ${paymentMethod === 'cod' ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]' : 'bg-[#1A1A1A] border-[#2A2A2A] text-gray-400 hover:border-[#D4AF37]/50'}`}
                            >
                                <Truck size={28} />
                                <span className="font-medium">COD</span>
                            </div>
                        </div>

                        {/* Faux Card Details if Card selected */}
                        {paymentMethod === 'card' && (
                            <div className="mt-6 p-4 rounded-xl bg-[#0F0F0F] border border-[#2A2A2A] animate-fade-in">
                                <p className="text-xs text-gray-500 mb-2 flex items-center gap-2"><Lock size={12} /> Secure Payment Gateway</p>
                                <input type="text" placeholder="Card Number" disabled className="input-field w-full mb-3 opacity-50 cursor-not-allowed bg-[#1A1A1A]" value="**** **** **** 4242" />
                                <div className="grid grid-cols-2 gap-3">
                                    <input type="text" placeholder="Expiry" disabled className="input-field w-full opacity-50 cursor-not-allowed bg-[#1A1A1A]" value="12/28" />
                                    <input type="text" placeholder="CVV" disabled className="input-field w-full opacity-50 cursor-not-allowed bg-[#1A1A1A]" value="***" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column - Summary */}
                <div className="w-full lg:w-96">
                    <div className="glass-panel p-6 rounded-2xl sticky top-24 border border-[#2A2A2A]">
                        <h3 className="text-xl font-bold mb-4 text-white">Order Summary</h3>

                        <div className="space-y-3 mb-6">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="text-gray-400 truncate w-40">{item.title} (x{item.quantity})</span>
                                    <span className="text-gray-200">₹{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                            <div className="h-px bg-[#2A2A2A] my-4"></div>
                            <div className="flex justify-between text-gray-400">
                                <span>Subtotal</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Tax (10%)</span>
                                <span>₹{(total * 0.1).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-green-400 font-medium">
                                <span>Delivery</span>
                                <span>Free</span>
                            </div>
                            <div className="h-px bg-[#2A2A2A] my-4"></div>
                            <div className="flex justify-between text-xl font-bold text-[#D4AF37]">
                                <span>Grand Total</span>
                                <span>₹{(total * 1.1).toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            disabled={loading}
                            className="w-full btn-primary py-3 rounded-xl text-lg shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-2 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-400 disabled:shadow-none"
                        >
                            {loading ? 'Processing...' : `Place Order ₹${(total * 1.1).toFixed(2)}`}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
