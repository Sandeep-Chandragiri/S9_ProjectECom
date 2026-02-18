import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Zap, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.error('Error fetching product:', error);
                toast.error("Failed to load product");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <LoadingSpinner />;
    if (!product) return <div className="text-center py-20">Product not found</div>;

    const handleBuyNow = () => {
        addToCart(product);
        navigate('/cart');
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-500 hover:text-black mb-8 group"
            >
                <ArrowLeft size={20} className="mr-1 group-hover:-translate-x-1 transition-transform" /> Back
            </button>

            <div className="glass-panel p-8 rounded-3xl flex flex-col md:flex-row gap-12">
                <div className="w-full md:w-1/2 bg-white rounded-2xl p-8 flex items-center justify-center">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-[500px] object-contain hover:scale-105 transition-transform duration-500"
                    />
                </div>

                <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <span className="text-blue-400 uppercase tracking-wider text-sm font-semibold mb-2">{product.category}</span>
                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-gray-200 bg-clip-text text-transparent mb-4">{product.title}</h1>
                    <div className="flex items-center mb-6">
                        <span className="text-3xl font-bold font-mono text-white">₹{product.price.toFixed(2)}</span>
                        <div className="ml-4 flex items-center">
                            <div className="flex text-yellow-400">
                                {'★'.repeat(Math.round(product.rating?.rate || 0))}
                                <span className="text-gray-600">
                                    {'★'.repeat(5 - Math.round(product.rating?.rate || 0))}
                                </span>
                            </div>
                            <span className="text-gray-400 text-sm ml-2">({product.rating?.count} reviews)</span>
                        </div>
                    </div>

                    <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                        {product.description}
                    </p>

                    <div className="flex gap-4 mt-auto">
                        <button
                            onClick={() => addToCart(product)}
                            className="flex-1 btn-secondary py-3 flex items-center justify-center gap-2 text-lg"
                        >
                            <ShoppingCart size={22} /> Add to Cart
                        </button>
                        <button
                            onClick={handleBuyNow}
                            className="flex-1 btn-primary py-3 flex items-center justify-center gap-2 text-lg"
                        >
                            <Zap size={22} /> Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
