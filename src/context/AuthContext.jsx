import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('krishna_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Simulate login by checking against specific "registered" users in LS or just mock it
        // For this simple task, we'll check if a user exists in 'krishna_users_db' (simulated DB)
        const usersDb = JSON.parse(localStorage.getItem('krishna_users_db') || '[]');
        const foundUser = usersDb.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const { password, ...userWithoutPass } = foundUser;
            setUser(userWithoutPass);
            localStorage.setItem('krishna_user', JSON.stringify(userWithoutPass));
            return { success: true };
        }
        return { success: false, message: 'Invalid email or password' };
    };

    const register = (userData) => {
        const usersDb = JSON.parse(localStorage.getItem('krishna_users_db') || '[]');

        if (usersDb.find(u => u.email === userData.email)) {
            return { success: false, message: 'User with this email already exists' };
        }

        if (usersDb.find(u => u.username === userData.username)) {
            return { success: false, message: 'Username is already taken' };
        }

        const newUser = {
            id: Date.now(),
            ...userData // Spread all fields: name, username, phone, address, gender, dob, etc.
        };

        usersDb.push(newUser);
        localStorage.setItem('krishna_users_db', JSON.stringify(usersDb));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('krishna_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
