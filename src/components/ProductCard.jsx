import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const isWishlisted = isInWishlist(product.id);

    // Shorten text helper
    const truncate = (str, n) => str?.length > n ? str.substr(0, n - 1) + "..." : str;

    return (
        <div className="card-gloss rounded-2xl p-4 flex flex-col h-full card-hover group relative overflow-hidden">
            <button
                onClick={(e) => {
                    e.preventDefault();
                    toggleWishlist(product);
                }}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[#1A1A1A]/50 hover:bg-[#1A1A1A] backdrop-blur-md transition-all text-white border border-white/10"
            >
                <Heart size={18} className={isWishlisted ? "fill-[#D4AF37] text-[#D4AF37]" : "text-gray-300 group-hover:text-[#D4AF37]"} />
            </button>

            <Link to={`/product/${product.id}`} className="flex-1 flex flex-col items-center">
                <div className="w-full h-48 flex items-center justify-center p-4 bg-white rounded-xl mb-4 relative overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                </div>
                <h3 className="font-semibold text-gray-200 text-lg mb-1 leading-tight text-center group-hover:text-[#D4AF37] transition-colors">
                    {truncate(product.title, 40)}
                </h3>
                <p className="text-sm text-gray-400 capitalize mb-2">{product.category}</p>
            </Link>

            <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#2A2A2A]">
                <span className="text-xl font-bold font-mono text-[#D4AF37]">₹{product.price.toFixed(2)}</span>
                <button
                    onClick={() => addToCart(product)}
                    className="bg-[#D4AF37] text-black p-2.5 rounded-full hover:bg-[#E5C158] transition-colors active:scale-95 shadow-md hover:shadow-[#D4AF37]/50"
                    title="Add to Cart"
                >
                    <ShoppingCart size={20} />
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
