import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();

    return (
        <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/60 p-4 rounded-2xl border border-white/40 shadow-sm mb-4">
            <div className="w-24 h-24 bg-white rounded-xl p-2 flex items-center justify-center shrink-0">
                <img src={item.image} alt={item.title} className="max-w-full max-h-full object-contain" />
            </div>

            <div className="flex-1 text-center sm:text-left">
                <h3 className="font-semibold text-gray-800 line-clamp-1">{item.title}</h3>
                <p className="text-gray-500 text-sm capitalize">{item.category}</p>
                <p className="font-mono text-lg font-bold mt-1">₹{(item.price * item.quantity).toFixed(2)}</p>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center bg-[#2A2A2A] border border-[#333] rounded-full px-2 py-1">
                    <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                    >
                        <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-medium text-white">{item.quantity}</span>
                    <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-gray-400 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-full transition-colors"
                    >
                        <Plus size={16} />
                    </button>
                </div>

                <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Remove"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
};

export default CartItem;
