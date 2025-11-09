import { projectId, publicAnonKey } from './info.jsx';

const supabaseUrl = `https://${projectId}.supabase.co`;

// Simple fetch-based client for API calls
class SimpleSupabaseClient {
  constructor(url, key) {
    this.url = url;
    this.key = key;
  }

  // Simple API request helper
  async request(endpoint, options = {}) {
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'apikey': this.key,
        'Authorization': `Bearer ${this.key}`,
        ...(options.headers || {}),
      },
    };

    try {
      const response = await fetch(`${this.url}${endpoint}`, config);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Auth methods
  auth = {
    signInWithPassword: async (credentials) => {
      return this.request('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
    },

    signUp: async (credentials) => {
      return this.request('/auth/v1/signup', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
    },

    signOut: async () => {
      return this.request('/auth/v1/logout', {
        method: 'POST',
      });
    },

    getSession: async () => {
      // Mock implementation
      return { data: { session: null }, error: null };
    },

    onAuthStateChange: (callback) => {
      // Simple mock implementation
      return {
        data: {
          subscription: {
            unsubscribe: () => {},
          },
        },
      };
    },

    getUser: async (token) => {
      return this.request('/auth/v1/user', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
    },
  };
}

// Create a singleton client
export const supabase = new SimpleSupabaseClient(supabaseUrl, publicAnonKey);

// Helper functions
export const getAccessToken = async () => {
  // Mock: replace with actual session storage retrieval if needed
  return null;
};

export const isAuthenticated = async () => {
  const token = await getAccessToken();
  return !!token;
};

export const getCurrentUser = async () => {
  const token = await getAccessToken();
  if (!token) return null;

  try {
    const { data } = await supabase.auth.getUser(token);
    return data.user || null;
  } catch {
    return null;
  }
};
