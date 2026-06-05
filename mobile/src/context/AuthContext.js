import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as authApi from '../api/auth.api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        try {
          const res = await authApi.getMe();
          if (res.data.success) {
            setUser(res.data.data);
          } else {
            await AsyncStorage.removeItem('token');
          }
        } catch (error) {
          console.error("Auth init failed", error);
          await AsyncStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (credentials) => {
    try {
      const res = await authApi.login(credentials);
      if (res.data.success) {
        await AsyncStorage.setItem('token', res.data.data.token);
        setUser(res.data.data);
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  const register = async (data) => {
    try {
      const res = await authApi.register(data);
      if (res.data.success) {
        await AsyncStorage.setItem('token', res.data.data.token);
        setUser(res.data.data);
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  const logout = async () => {
    await AsyncStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
