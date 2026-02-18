import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import CartItem from '../components/CartItem';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

const Cart = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const total = getCartTotal();
    const { user } = useAuth();
    const { placeOrder } = useOrder();
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (!user) {
            toast.error('Please login to checkout');
            navigate('/login');
            return;
        }
        navigate('/checkout');
    };

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
                <div className="bg-gray-100 p-8 rounded-full mb-6">
                    <ShoppingBag size={64} className="text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/products" className="btn-primary flex items-center gap-2">
                    Start Shopping <ArrowRight size={18} />
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold mb-8">Shopping Cart ({cartItems.length} items)</h2>

            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1 space-y-4 animate-slide-up">
                    {cartItems.map(item => (
                        <CartItem key={item.id} item={item} />
                    ))}
                </div>

                <div className="w-full lg:w-96">
                    <div className="glass-panel p-6 rounded-2xl sticky top-24 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        <h3 className="text-xl font-bold mb-4">Order Summary</h3>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="text-green-600 font-medium">Free</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax</span>
                                <span>₹{(total * 0.1).toFixed(2)}</span>
                            </div>
                            <div className="h-px bg-gray-200 my-2"></div>
                            <div className="flex justify-between text-xl font-bold text-black">
                                <span>Total</span>
                                <span>₹{(total * 1.1).toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full btn-primary py-3 rounded-xl text-lg shadow-lg shadow-black/10"
                        >
                            Checkout Now
                        </button>
                        <Link to="/products" className="block text-center text-sm text-gray-500 hover:text-black mt-4 underline">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
