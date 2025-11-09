import { useState, useEffect, createContext, useContext } from 'react';
import { supabase } from '../utils/supabase/client.jsx';
import { authAPI, profileAPI } from '../utils/api.jsx';

const AuthContext = createContext();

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
    try {
      const response = await profileAPI.getProfile();
      setProfile(response.profile);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setProfile(null);
    }
  };

  const signUp = async (userData) => {
    try {
      setLoading(true);
      await authAPI.signUp(userData);
      const { session: newSession } = await authAPI.signIn(userData.email, userData.password);
      if (newSession) {
        setSession(newSession);
        setUser(newSession.user);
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
      const { session: newSession } = await authAPI.signIn(email, password);
      if (newSession) {
        setSession(newSession);
        setUser(newSession.user);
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
    try {
      const response = await profileAPI.updateProfile(updates);
      setProfile(response.profile);
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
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

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email);
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          await refreshProfile();
        } else {
          setProfile(null);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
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

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to check user role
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
