import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, Clock, CheckCircle, XCircle, ArrowRight, RotateCcw, MapPin, CreditCard, ShoppingBag, Phone, X, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOrder } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Orders = () => {
    const { addToCart } = useCart();
    const { orders, cancelOrder } = useOrder();
    const { user } = useAuth();
    const navigate = useNavigate();

    // Loading State
    const [loading, setLoading] = useState(true);

    // Cancellation States
    const [confirmingId, setConfirmingId] = useState(null);
    const [isCancelling, setIsCancelling] = useState(false);
    const [cancelProgress, setCancelProgress] = useState(0);
    const [cancelStep, setCancelStep] = useState('');

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }, []);

    const handleReorder = (item) => {
        addToCart(item);
    };

    const handleCancelClick = (orderId) => {
        setConfirmingId(orderId);
    };

    const confirmCancel = async () => {
        setIsCancelling(true);
        const orderId = confirmingId;

        // Simulation steps
        const steps = [
            { pct: 20, text: "Contacting warehouse..." },
            { pct: 50, text: "Reverting payment..." },
            { pct: 80, text: "Updating order status..." },
        ];

        for (const step of steps) {
            setCancelProgress(step.pct);
            setCancelStep(step.text);
            await new Promise(resolve => setTimeout(resolve, 800));
        }

        setCancelProgress(100);
        setCancelStep("Order Cancelled");
        await new Promise(resolve => setTimeout(resolve, 300));

        cancelOrder(orderId);
        setIsCancelling(false);
        setConfirmingId(null);
        setCancelProgress(0);

        navigate('/order-cancelled', { state: { orderId } });
        toast.success("Order cancelled successfully");
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'text-green-400 bg-green-400/10 border-green-400/20';
            case 'Pending': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
            case 'Cancelled': return 'text-red-400 bg-red-400/10 border-red-400/20';
            default: return 'text-gray-400';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Delivered': return <CheckCircle size={14} />;
            case 'Pending': return <Clock size={14} />;
            case 'Cancelled': return <XCircle size={14} />;
            default: return <Clock size={14} />;
        }
    };

    if (loading) {
        return (
            <div className="min-h-[85vh] flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in py-12">
                <div className="bg-[#1A1A1A] p-8 rounded-full mb-6 border border-[#2A2A2A]">
                    <Package size={64} className="text-[#D4AF37]" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">No orders yet</h2>
                <p className="text-gray-400 mb-8">You haven't placed any orders yet. Start shopping!</p>
                <Link to="/products" className="btn-primary flex items-center gap-2 px-8 py-3">
                    Start Shopping <ArrowRight size={18} />
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-[85vh] py-12 px-4 md:px-8 max-w-7xl mx-auto relative">

            {/* Confirmation Modal */}
            {confirmingId && !isCancelling && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
                    <div className="glass-panel p-8 rounded-2xl max-w-sm w-full text-center border border-red-500/30">
                        <div className="w-16 h-16 mx-auto bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                            <XCircle className="text-red-500" size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Cancel this order?</h3>
                        <p className="text-gray-400 mb-6">Are you sure you want to cancel order <span className="font-mono text-[#D4AF37]">{confirmingId}</span>? This action cannot be undone.</p>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setConfirmingId(null)}
                                className="flex-1 px-4 py-2 rounded-lg bg-[#2A2A2A] text-white hover:bg-[#333] transition-colors"
                            >
                                No, Keep Order
                            </button>
                            <button
                                onClick={confirmCancel}
                                className="flex-1 px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-colors"
                            >
                                Yes, Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Simulated Progress Modal */}
            {isCancelling && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
                    <div className="glass-panel p-8 rounded-2xl max-w-sm w-full text-center border border-[#D4AF37]/30 shadow-[0_0_50px_rgba(212,175,55,0.2)]">
                        <div className="w-16 h-16 mx-auto mb-6 relative">
                            <div className="absolute inset-0 rounded-full border-4 border-[#2A2A2A]"></div>
                            <div className="absolute inset-0 rounded-full border-4 border-t-[#D4AF37] border-r-[#D4AF37] animate-spin"></div>
                            <Loader2 className="absolute inset-0 m-auto text-[#D4AF37] animate-pulse" size={32} />
                        </div>
                        <h2 className="text-xl font-bold text-white mb-2">Cancelling Order...</h2>
                        <p className="text-gray-400 text-sm mb-6">{cancelStep}</p>

                        <div className="w-full bg-[#2A2A2A] rounded-full h-2 overflow-hidden">
                            <div
                                className="bg-red-500 h-full transition-all duration-300 ease-out"
                                style={{ width: `${cancelProgress}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            )}

            <div className="mb-10 text-center md:text-left">
                <h1 className="text-4xl font-bold text-white mb-2">My Orders</h1>
                <p className="text-gray-400">Track and manage your recent purchases</p>
            </div>

            <div className="space-y-6">
                {orders.map((order, index) => (
                    <div
                        key={order.id}
                        className={`card-gloss rounded-2xl p-6 md:p-8 animate-slide-up hover:border-[#D4AF37]/50 transition-all duration-300 group ${order.status === 'Cancelled' ? 'opacity-75 grayscale-[0.5]' : ''}`}
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        {/* Order Header */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 pb-6 border-b border-[#2A2A2A] gap-4">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors">{order.id}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 ${getStatusColor(order.status)}`}>
                                        {getStatusIcon(order.status)} {order.status}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 flex items-center gap-2">
                                    <Clock size={12} /> {order.date}
                                </p>
                            </div>
                            <div className="text-left md:text-right">
                                <p className="text-sm text-gray-400 mb-1">Total Amount</p>
                                <p className="text-2xl font-bold text-[#D4AF37]">₹{typeof order.total === 'number' ? order.total.toFixed(2) : order.total}</p>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-6">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex flex-col md:flex-row items-center gap-6">
                                    <div className="w-full md:w-24 h-24 rounded-lg overflow-hidden border border-[#2A2A2A] relative group-hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-shadow">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 text-center md:text-left">
                                        <h4 className="text-white font-medium text-lg mb-1">{item.title}</h4>
                                        <p className="text-gray-500 text-sm">Qty: {item.quantity} × ₹{item.price}</p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                                        {order.status !== 'Cancelled' && (
                                            <button
                                                onClick={() => handleReorder(item)}
                                                className="btn-primary py-2 px-5 text-sm flex items-center justify-center gap-2"
                                            >
                                                <RotateCcw size={16} /> Buy Again
                                            </button>
                                        )}
                                        {order.status === 'Cancelled' && (
                                            <span className="text-red-400 text-sm font-medium italic">Item Cancelled</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Footer - Details */}
                        <div className="mt-8 pt-6 border-t border-[#2A2A2A] grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-[#1A1A1A]/50 p-4 rounded-xl border border-[#2A2A2A]">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                                        <CreditCard size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Payment Method</p>
                                        <p className="text-gray-200 font-medium">{order.paymentMethod || 'Credit Card'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-[#1A1A1A]/50 p-4 rounded-xl border border-[#2A2A2A] flex justify-between items-start">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                                        <MapPin size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Delivery Address</p>
                                        {/* Handle both string addresses (old) and object addresses (new) */}
                                        {typeof order.deliveryAddress === 'object' ? (
                                            <>
                                                <p className="text-gray-200 font-medium">{order.deliveryAddress.fullName}</p>
                                                <p className="text-gray-400 text-sm">{order.deliveryAddress.address}</p>
                                                <p className="text-gray-400 text-sm">
                                                    {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                                                </p>
                                            </>
                                        ) : (
                                            <p className="text-gray-300 text-sm">{order.address || order.deliveryAddress}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Cancel Button Placement */}
                                {order.status === 'Pending' && (
                                    <button
                                        onClick={() => handleCancelClick(order.id)}
                                        className="text-red-500 hover:text-red-400 hover:bg-red-500/10 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-red-500/20"
                                    >
                                        Cancel Order
                                    </button>
                                )}
                            </div>
                        </div>

                        {order.status === 'Cancelled' && (
                            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-center">
                                <p className="text-red-400 text-sm">This order has been cancelled. Funds will be refunded to your original payment method.</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
