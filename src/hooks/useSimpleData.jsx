import { useState, useEffect, useCallback } from 'react';
import { dataService } from '../services/SimpleDataService.jsx';

// Generic hook for data fetching with caching
export const useData = (key, fetchFunction, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { autoRefresh = false, refreshInterval = 30000, dependencies = [] } = options;

  const fetchData = useCallback(async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFunction(forceRefresh);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error(`Error fetching ${key}:`, err);
    } finally {
      setLoading(false);
    }
  }, [fetchFunction, key]);

  const refresh = useCallback(() => {
    fetchData(true);
  }, [fetchData]);

  useEffect(() => {
    // Subscribe to data changes
    const unsubscribe = dataService.subscribe(key, (newData) => {
      setData(newData);
      setLoading(false);
    });

    // Initial fetch
    fetchData();

    return unsubscribe;
  }, [fetchData, key, ...dependencies]);

  useEffect(() => {
    if (autoRefresh && refreshInterval > 0) {
      const interval = setInterval(() => {
        fetchData(true);
      }, refreshInterval);

      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval, fetchData]);

  return { data, loading, error, refresh };
};

// Hook for market prices
export const usePrices = () => {
  return useData('prices', dataService.getPrices.bind(dataService), {
    autoRefresh: true,
    refreshInterval: 60000, // Refresh every minute
  });
};

// Hook for updating prices
export const useUpdatePrices = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updatePrices = async (prices) => {
    try {
      setLoading(true);
      setError(null);
      const result = await dataService.updatePrices(prices);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update prices';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { updatePrices, loading, error };
};

// Hook for pickup requests (mocked)
export const usePickups = () => {
  return {
    data: [],
    loading: false,
    error: null,
    refresh: () => {},
  };
};

// Hook for analytics (mocked)
export const useAnalytics = () => {
  return {
    data: {
      total_pickups: 5,
      pending_pickups: 2,
      completed_pickups: 3,
      total_earnings: 450
    },
    loading: false,
    error: null,
    refresh: () => {},
  };
};

// Hook for location-based services
export const useLocation = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLoading(false);
      },
      (error) => {
        setError(error.message);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  }, []);

  useEffect(() => {
    getCurrentLocation();
  }, [getCurrentLocation]);

  return { location, loading, error, refresh: getCurrentLocation };
};

// Hook for real-time notifications
export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((notification) => {
    const id = Date.now().toString();
    const newNotification = { ...notification, id, timestamp: new Date() };
    setNotifications(prev => [newNotification, ...prev].slice(0, 50)); // Keep last 50 notifications
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications,
  };
};
