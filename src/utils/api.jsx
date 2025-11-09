// api.js
import { projectId, publicAnonKey } from './supabase/info.js';
import { supabase, getAccessToken } from './supabase/client.js';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-de1c3c83`;

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const token = await getAccessToken();
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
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
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    return data;
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  },

  getSession: async () => {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw new Error(error.message);
    return data;
  },
};

// User Profile API
export const profileAPI = {
  getProfile: async () => apiRequest('/profile'),
  updateProfile: async (updates) => apiRequest('/profile', { method: 'PUT', body: JSON.stringify(updates) }),
};

// Pickup Request API
export const pickupAPI = {
  createPickup: async (pickupData) => apiRequest('/pickups', { method: 'POST', body: JSON.stringify(pickupData) }),
  getPickups: async () => apiRequest('/pickups'),
  updatePickupStatus: async (pickupId, status, feriwalaId) => apiRequest(`/pickups/${pickupId}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status, feriwala_id: feriwalaId }),
  }),
};

// Pricing API
export const pricingAPI = {
  getPrices: async () => apiRequest('/prices'),
  updatePrices: async (prices) => apiRequest('/prices', { method: 'PUT', body: JSON.stringify(prices) }),
};

// Inventory API
export const inventoryAPI = {
  addInventory: async (inventoryData) => apiRequest('/inventory', { method: 'POST', body: JSON.stringify(inventoryData) }),
  getInventory: async () => apiRequest('/inventory'),
};

// Earnings API
export const earningsAPI = {
  recordEarning: async (earningData) => apiRequest('/earnings', { method: 'POST', body: JSON.stringify(earningData) }),
  getEarnings: async () => apiRequest('/earnings'),
};

// Analytics API
export const analyticsAPI = {
  getDashboardAnalytics: async () => apiRequest('/analytics/dashboard'),
};

// Discovery API
export const discoveryAPI = {
  getNearbyFeriwalas: async (lat, lng, radius) => {
    const params = new URLSearchParams();
    if (lat) params.append('lat', lat);
    if (lng) params.append('lng', lng);
    if (radius) params.append('radius', radius);
    return apiRequest(`/nearby/feriwalas${params.toString() ? `?${params.toString()}` : ''}`);
  },

  getNearbyKabadiwalas: async (lat, lng, radius) => {
    const params = new URLSearchParams();
    if (lat) params.append('lat', lat);
    if (lng) params.append('lng', lng);
    if (radius) params.append('radius', radius);
    return apiRequest(`/nearby/kabadiwalas${params.toString() ? `?${params.toString()}` : ''}`);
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
