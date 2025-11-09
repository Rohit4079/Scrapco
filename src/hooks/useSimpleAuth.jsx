import { useState, useEffect, createContext, useContext } from 'react';
import { authAPI } from '../utils/simple-api.jsx';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async () => {
    if (!user) {
      setProfile(null);
      return;
    }

    // Mock profile data
    const mockProfile = {
      id: user.id,
      email: user.email,
      name: 'John Doe',
      role: 'customer',
      phone: '+91 9876543210',
      address: '123 Main St',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setProfile(mockProfile);
  };

  const signUp = async (userData) => {
    try {
      setLoading(true);
      const { data } = await authAPI.signIn(userData.email, userData.password); // Mock signUp
      if (data.session) {
        setSession(data.session);
        setUser(data.session.user);
        await refreshProfile();
      }
    } catch (error) {
      console.error('Error signing up:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email, password) => {
    try {
      setLoading(true);
      const { data } = await authAPI.signIn(email, password);
      if (data.session) {
        setSession(data.session);
        setUser(data.session.user);
        await refreshProfile();
      }
    } catch (error) {
      console.error('Error signing in:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setLoading(true);
      await authAPI.signOut();
      setUser(null);
      setSession(null);
      setProfile(null);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates) => {
    if (profile) {
      const updatedProfile = { ...profile, ...updates };
      setProfile(updatedProfile);
    }
  };

  useEffect(() => {
    const getInitialSession = async () => {
      try {
        const { data } = await authAPI.getSession();
        if (data.session) {
          setSession(data.session);
          setUser(data.session.user);
          await refreshProfile();
        }
      } catch (error) {
        console.error('Error getting initial session:', error);
      } finally {
        setLoading(false);
      }
    };

    getInitialSession();
  }, []);

  const value = {
    user,
    session,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to check if user has a specific role
export const useRole = (requiredRole) => {
  const { profile } = useAuth();
  if (!requiredRole) return true;
  return profile?.role === requiredRole;
};

// Custom hook to check if user is authenticated
export const useIsAuthenticated = () => {
  const { user, loading } = useAuth();
  return { isAuthenticated: !!user, loading };
};
