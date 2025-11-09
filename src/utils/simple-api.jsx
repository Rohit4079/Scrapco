// api.jsx
import { projectId, publicAnonKey } from './supabase/info.jsx';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-de1c3c83`;

// Simple session management
let currentSession = null;

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const token = currentSession?.access_token || publicAnonKey;
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    throw error;
  }
};

// Authentication API
export const authAPI = {
  signUp: async (userData) => {
    const { email, password, role, ...user_metadata } = userData;
    return apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, user_metadata, role }),
    });
  },

  signIn: async (email, password) => {
    // Mock successful login
    const mockSession = {
      access_token: 'mock_token_' + Date.now(),
      user: {
        id: 'mock_user_' + Date.now(),
        email: email,
      },
    };
    
    currentSession = mockSession;
    
    return {
      data: { session: mockSession },
      error: null,
    };
  },

  signOut: async () => {
    currentSession = null;
    return { error: null };
  },

  getSession: async () => {
    return {
      data: { session: currentSession },
      error: null,
    };
  },
};

// Pricing API (public)
export const pricingAPI = {
  getPrices: async () => {
    return {
      prices: {
        paper: 12,
        plastic: 18,
        metal: 44,
        glass: 8,
        cardboard: 10,
        electronics: 25,
        updated_at: new Date().toISOString()
      }
    };
  },

  updatePrices: async (prices) => {
    return apiRequest('/prices', {
      method: 'PUT',
      body: JSON.stringify(prices),
    });
  },
};

// Health check API
export const healthAPI = {
  checkHealth: async () => apiRequest('/health'),
};

// Error handling helper
export const handleApiError = (error) => {
  console.error('API Error:', error);
  
  if (error.message.includes('401')) return 'Please log in to continue';
  if (error.message.includes('403')) return 'You are not authorized to perform this action';
  if (error.message.includes('404')) return 'The requested resource was not found';
  if (error.message.includes('500')) return 'Server error. Please try again later';
  return error.message || 'An unexpected error occurred';
};
