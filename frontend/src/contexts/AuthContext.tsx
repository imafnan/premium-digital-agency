'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axiosInstance from '../lib/axios';
import { AdminUser, AuthState } from '../types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    token: null,
    admin: null,
    isAuthenticated: false,
    loading: true,
  });

  const checkAuth = async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    if (!token) {
      setState({
        token: null,
        admin: null,
        isAuthenticated: false,
        loading: false,
      });
      return;
    }

    try {
      // Set global token before calling
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      const { data } = await axiosInstance.get('/auth/me');

      setState({
        token,
        admin: data.admin,
        isAuthenticated: true,
        loading: false,
      });
    } catch (error) {
      console.error('Session verification failed:', error);
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
      }
      delete axiosInstance.defaults.headers.common['Authorization'];
      setState({
        token: null,
        admin: null,
        isAuthenticated: false,
        loading: false,
      });
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setState((prev) => ({ ...prev, loading: true }));
      const { data } = await axiosInstance.post('/auth/login', { email, password });

      if (typeof window !== 'undefined') {
        localStorage.setItem('token', data.token);
      }
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;

      setState({
        token: data.token,
        admin: data.admin,
        isAuthenticated: true,
        loading: false,
      });
    } catch (error: any) {
      setState((prev) => ({ ...prev, loading: false }));
      throw error;
    }
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    delete axiosInstance.defaults.headers.common['Authorization'];
    setState({
      token: null,
      admin: null,
      isAuthenticated: false,
      loading: false,
    });
  };

  const refreshProfile = async () => {
    try {
      const { data } = await axiosInstance.get('/auth/me');
      setState((prev) => ({
        ...prev,
        admin: data.admin,
      }));
    } catch (error) {
      console.error('Failed to refresh profile:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
