import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const OrderContext = createContext();

export const useOrder = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const storedOrders = localStorage.getItem('krishna_orders');
        if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('krishna_orders', JSON.stringify(orders));
    }, [orders]);

    const placeOrder = (orderDetails) => {
        const newOrder = {
            id: `ORD-${Math.floor(1000 + Math.random() * 9000)}-XAV`,
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
            status: 'Pending',
            ...orderDetails
        };

        setOrders(prev => [newOrder, ...prev]);
        return newOrder;
    };

    const getUserOrders = (userId) => {
        // In a real app, this would filter by userId.
        // For this mock auth, we'll assume all local orders belong to the current user
        // or filter if userId is stored in the order.
        return orders;
    };

    const cancelOrder = (orderId) => {
        setOrders(prev => prev.map(order =>
            order.id === orderId ? { ...order, status: 'Cancelled' } : order
        ));
    };

    return (
        <OrderContext.Provider value={{ orders, placeOrder, getUserOrders, cancelOrder }}>
            {children}
        </OrderContext.Provider>
    );
};
