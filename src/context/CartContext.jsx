import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const storedCart = localStorage.getItem('krishna_cart');
        if (storedCart) {
            setCartItems(JSON.parse(storedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('krishna_cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product) => {
        const existing = cartItems.find(item => item.id === product.id);

        if (existing) {
            setCartItems(prev => prev.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
            toast.success(`Updated quantity for ${product.title.substring(0, 15)}...`);
        } else {
            setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
            toast.success('Added to cart!');
        }
    };

    const removeFromCart = (productId) => {
        setCartItems(prev => prev.filter(item => item.id !== productId));
        toast.success('Removed from cart');
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) {
            // Don't remove here, let the UI handle explicit removal or show toast if we want
            // For now, adhere to previous logic:
            removeFromCart(productId);
            return;
        }
        setCartItems(prev =>
            prev.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item)
        );
    };

    const clearCart = () => {
        setCartItems([]);
        localStorage.removeItem('krishna_cart');
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getCartTotal,
            getCartCount
        }}>
            {children}
        </CartContext.Provider>
    );
};
