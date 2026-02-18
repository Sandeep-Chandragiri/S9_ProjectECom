import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { getCartCount } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 glass-panel border-b border-white/20 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2 group">
                    <div className="bg-[#D4AF37] text-black p-2 rounded-lg group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(212,175,55,0.5)]">
                        <Package size={24} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">XAVION</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link to="/" className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium">Home</Link>
                    <Link to="/products" className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium">Products</Link>
                    <Link to="/about" className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium">About</Link>
                    {user && <Link to="/orders" className="text-gray-300 hover:text-[#D4AF37] transition-colors font-medium">My Orders</Link>}
                </div>

                <div className="flex items-center space-x-6">
                    <Link to="/wishlist" className="text-gray-300 hover:text-[#D4AF37] transition-colors relative group" title="Wishlist">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart group-hover:fill-[#D4AF37]/20 transition-all"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                    </Link>

                    <Link to="/cart" className="relative group">
                        <ShoppingCart className="text-gray-300 group-hover:text-[#D4AF37] transition-colors" size={24} />
                        {getCartCount() > 0 && (
                            <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-black text-xs w-5 h-5 flex items-center justify-center rounded-full animate-fade-in font-bold shadow-lg">
                                {getCartCount()}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="flex items-center space-x-4">
                            <Link to="/profile" className="flex items-center space-x-2 text-gray-300 hover:text-[#D4AF37] transition-colors">
                                <User size={24} />
                                <span className="hidden sm:inline font-medium text-gray-200">{user.name}</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                                title="Logout"
                            >
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn-primary text-sm px-6 py-2">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
