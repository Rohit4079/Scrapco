import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info.jsx';

const supabaseUrl = `https://${projectId}.supabase.co`;

// Create a singleton Supabase client for frontend use
export const supabase = createClient(supabaseUrl, publicAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Helper function to get the current user's access token
export const getAccessToken = async () => {
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token;
};

// Helper function to check if user is authenticated
export const isAuthenticated = async () => {
  const { data } = await supabase.auth.getSession();
  return !!data.session?.user;
};

// Helper function to get current user
export const getCurrentUser = async () => {
  const { data } = await supabase.auth.getSession();
  return data.session?.user || null;
};
