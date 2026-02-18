import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Calendar, LogOut, Package, Clock, ShoppingBag, ArrowRight, DollarSign } from 'lucide-react';

const Profile = () => {
    const { user, logout } = useAuth();
    const { orders } = useOrder();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    // Calculate Stats
    const totalOrders = orders.length;
    // Filter out cancelled orders for total spent calculation
    const validOrders = orders.filter(o => o.status !== 'Cancelled');
    const totalSpent = validOrders.reduce((acc, curr) => acc + (typeof curr.total === 'number' ? curr.total : 0), 0);
    const lastOrderDate = orders.length > 0 ? orders[0].date : 'N/A';

    return (
        <div className="min-h-[85vh] py-12 px-4 flex justify-center items-start">
            <div className="w-full max-w-4xl card-gloss rounded-[2rem] border border-[#2A2A2A] overflow-hidden animate-fade-in">
                {/* Header */}
                <div className="bg-[#1A1A1A] p-8 border-b border-[#2A2A2A] flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8C721D] flex items-center justify-center text-3xl font-bold text-black shadow-lg shadow-[#D4AF37]/20">
                            {user.name?.charAt(0) || <User />}
                        </div>
                        <div className="text-center md:text-left">
                            <h1 className="text-3xl font-bold text-white">{user.name}</h1>
                            <p className="text-[#D4AF37] font-medium">@{user.username}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="btn-secondary flex items-center gap-2 py-2.5 px-6 text-sm border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-500"
                    >
                        <LogOut size={18} /> Sign Out
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

                    {/* Personal Info */}
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 border-b border-[#2A2A2A] pb-3">
                            <User className="text-[#D4AF37]" size={20} /> Personal Information
                        </h2>

                        <div className="space-y-4">
                            <InfoItem icon={<Mail size={18} />} label="Email Address" value={user.email} />
                            <InfoItem icon={<Phone size={18} />} label="Phone Number" value={user.phone} />
                            <InfoItem icon={<User size={18} />} label="Gender" value={user.gender} />
                            <InfoItem icon={<Calendar size={18} />} label="Date of Birth" value={user.dob} />
                        </div>
                    </div>

                    {/* Address Info */}
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 border-b border-[#2A2A2A] pb-3">
                            <MapPin className="text-[#D4AF37]" size={20} /> Shipping Address
                        </h2>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0F0F0F] border border-[#2A2A2A]">
                                <MapPin className="text-gray-500 mt-1 shrink-0" size={18} />
                                <div>
                                    <p className="text-gray-400 text-sm mb-1">Primary Address</p>
                                    <p className="text-white text-lg leading-snug">
                                        {user.address} <br />
                                        {user.city}, {user.state} - {user.pincode}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Statistics & Recent Activity */}
                    <div className="md:col-span-2 mt-4">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 border-b border-[#2A2A2A] pb-3 mb-6">
                            <Package className="text-[#D4AF37]" size={20} /> Order Activity
                        </h2>

                        {orders.length === 0 ? (
                            <div className="flex flex-col items-center justify-center text-center py-12 bg-[#0F0F0F] rounded-xl border border-[#2A2A2A] border-dashed">
                                <p className="text-gray-500 mb-4">No active orders found.</p>
                                <button onClick={() => navigate('/products')} className="text-[#D4AF37] hover:underline text-sm font-medium flex items-center justify-center gap-2">
                                    Start Shopping <ArrowRight size={16} />
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {/* Stats Row */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="p-4 rounded-xl bg-[#0F0F0F] border border-[#2A2A2A] flex flex-col items-center justify-center text-center">
                                        <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Total Orders</p>
                                        <p className="text-2xl font-bold text-white">{totalOrders}</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-[#0F0F0F] border border-[#2A2A2A] flex flex-col items-center justify-center text-center">
                                        <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Total Spent</p>
                                        <p className="text-2xl font-bold text-[#D4AF37]">₹{totalSpent.toFixed(2)}</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-[#0F0F0F] border border-[#2A2A2A] flex flex-col items-center justify-center text-center">
                                        <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Last Order</p>
                                        <p className="text-lg font-bold text-white">{lastOrderDate}</p>
                                    </div>
                                </div>

                                {/* Recent Orders Preview (Max 2) */}
                                <div className="space-y-4">
                                    <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider pl-1">Recent Orders</h3>
                                    {orders.slice(0, 2).map(order => (
                                        <div key={order.id} className="flex items-center justify-between p-4 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#D4AF37]/30 transition-colors group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-lg bg-[#2A2A2A] flex items-center justify-center text-[#D4AF37]">
                                                    <ShoppingBag size={20} />
                                                </div>
                                                <div>
                                                    <p className="text-white font-medium group-hover:text-[#D4AF37] transition-colors">{order.id}</p>
                                                    <p className="text-xs text-gray-500">{order.items.length} items • {order.date}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-white font-bold">₹{typeof order.total === 'number' ? order.total.toFixed(2) : order.total}</p>
                                                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${order.status === 'Delivered' ? 'text-green-400 bg-green-400/10' :
                                                    order.status === 'Cancelled' ? 'text-red-400 bg-red-400/10' :
                                                        'text-yellow-400 bg-yellow-400/10'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-4">
                                    <Link to="/orders" className="flex-1 btn-secondary py-3 flex items-center justify-center gap-2">
                                        View All Orders
                                    </Link>
                                    <Link to="/products" className="flex-1 btn-primary py-3 flex items-center justify-center gap-2">
                                        Continue Shopping
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const InfoItem = ({ icon, label, value }) => (
    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors">
        <div className="text-gray-500">{icon}</div>
        <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider">{label}</p>
            <p className="text-white font-medium">{value || 'N/A'}</p>
        </div>
    </div>
);

export default Profile;
