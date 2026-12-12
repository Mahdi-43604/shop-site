import React, { createContext, useState, useContext, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    const login = (userData, token) => {
        setUser(userData);
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        localStorage.removeItem('mahdi_cart');
        window.location.href = "/login";
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('userData');
        const storedToken = localStorage.getItem('authToken');
        try {
            if (storedUser && storedToken) {
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.log("Auth Error:", error.message)
            localStorage.removeItem("userData")
            localStorage.removeItem("authToken")
            setUser(null)
        }finally{
            setIsAuthLoading(false)
        }

    }, []);

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthLoading  }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);