import { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { XCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

const OrderCancelled = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { width, height } = useWindowSize();
    const orderId = location.state?.orderId;

    useEffect(() => {
        if (!orderId) {
            navigate('/orders');
        }
    }, [orderId, navigate]);

    if (!orderId) return null;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            <Confetti
                width={width}
                height={height}
                recycle={false}
                numberOfPieces={200}
                colors={['#EF4444', '#D4AF37', '#991B1B']}
                gravity={0.2}
            />

            <div className="glass-panel max-w-lg w-full p-8 rounded-3xl text-center border border-red-500/30 shadow-[0_0_50px_rgba(239,68,68,0.1)] animate-scale-in z-10">
                <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-pulse">
                    <XCircle className="text-red-500" size={48} strokeWidth={3} />
                </div>

                <h1 className="text-3xl font-bold text-white mb-2">Order Cancelled Successfully ❌</h1>
                <p className="text-gray-400 mb-8">Your order <span className="text-[#D4AF37] font-mono">{orderId}</span> has been cancelled and any payment will be refunded shortly.</p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/orders" className="flex-1 btn-secondary py-3 flex items-center justify-center gap-2">
                        <ShoppingBag size={20} /> Back to Orders
                    </Link>
                    <Link to="/products" className="flex-1 btn-primary py-3 flex items-center justify-center gap-2">
                        Continue Shopping <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderCancelled;
