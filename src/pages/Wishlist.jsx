import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
    const { wishlistItems } = useWishlist();

    return (
        <div className="min-h-[85vh] py-12 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
                    <Heart className="fill-[#D4AF37] text-[#D4AF37]" /> My Wishlist
                </h1>
                <p className="text-gray-400">Your favorite premium selections</p>
            </div>

            {wishlistItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 animate-fade-in text-center">
                    <div className="w-24 h-24 bg-[#1A1A1A] rounded-full flex items-center justify-center mb-6 shadow-xl border border-[#2A2A2A]">
                        <Heart size={40} className="text-[#D4AF37] opacity-50" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-4">Your wishlist is empty</h2>
                    <p className="text-gray-500 max-w-md mb-8">
                        Explore our exclusive collection and save your favorite items here.
                    </p>
                    <Link to="/products" className="btn-primary flex items-center gap-2 py-3 px-8 text-lg">
                        Browse Collection <ArrowRight size={20} />
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {wishlistItems.map((product) => (
                        <div key={product.id} className="animate-slide-up">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist;
