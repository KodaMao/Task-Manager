// context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in on app start
    useEffect(() => {
        const initAuth = () => {
            const token = localStorage.getItem('authToken');
            const userData = localStorage.getItem('user');

            if (token && userData) {
                setUser(JSON.parse(userData));
            }

            setLoading(false);
        };

        initAuth();
    }, []);

    const login = async (email, password) => {
        try {
            const response = await api.post('/Auth/login', {
                email,
                password
            });

            console.log('Login response:', response.data);

            if (response.data.success) {
                const { token, user } = response.data.data;

                localStorage.setItem('authToken', token);
                localStorage.setItem('user', JSON.stringify(user));

                setUser(user);
                return { success: true };
            } 
        } catch (error) {
            return { success: error.response.data.success, error: error.response.data.message };
        }
    };

    const register = async (username, email, password, confirmPassword) => {
        try {
            const response = await api.post('/Users/register', {
                username,
                email,
                password,
                confirmPassword
            });
            if (response.data.success) {
                const { token, user } = response.data.data;

                localStorage.setItem('authToken', token);
                localStorage.setItem('user', JSON.stringify(user));

                setUser(user);
                return { success: true };
            }
        } catch (error) {
             return { success: error.response.data.success, error: error.response.data.message };
        }
    };

    const logout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        setUser(null);
    };

    const value = {
        user,
        login,
        register,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};