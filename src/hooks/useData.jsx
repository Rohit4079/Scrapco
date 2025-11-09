import { useState, useEffect, useCallback } from 'react';
import { dataService } from '../services/DataService.jsx';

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

// Pickup hooks
export const usePickups = () => useData('pickups', dataService.getPickups.bind(dataService), { autoRefresh: true, refreshInterval: 30000 });
export const useCreatePickup = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createPickup = async (pickupData) => {
    try {
      setLoading(true);
      setError(null);
      const result = await dataService.createPickup(pickupData);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create pickup';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { createPickup, loading, error };
};

export const useUpdatePickupStatus = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateStatus = async (pickupId, status, feriwalaId) => {
    try {
      setLoading(true);
      setError(null);
      const result = await dataService.updatePickupStatus(pickupId, status, feriwalaId);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update pickup status';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { updateStatus, loading, error };
};

// Prices hooks
export const usePrices = () => useData('prices', dataService.getPrices.bind(dataService), { autoRefresh: true, refreshInterval: 60000 });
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

// Inventory hooks
export const useInventory = () => useData('inventory', dataService.getInventory.bind(dataService), { autoRefresh: true, refreshInterval: 45000 });
export const useAddInventory = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addItem = async (inventoryData) => {
    try {
      setLoading(true);
      setError(null);
      const result = await dataService.addInventoryItem(inventoryData);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add inventory item';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { addItem, loading, error };
};

// Earnings hooks
export const useEarnings = () => useData('earnings', dataService.getEarnings.bind(dataService), { autoRefresh: true, refreshInterval: 60000 });
export const useRecordEarning = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const recordEarning = async (earningData) => {
    try {
      setLoading(true);
      setError(null);
      const result = await dataService.recordEarning(earningData);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to record earning';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { recordEarning, loading, error };
};

// Analytics
export const useAnalytics = () => useData('analytics', dataService.getAnalytics.bind(dataService), { autoRefresh: true, refreshInterval: 120000 });

// Nearby feriwalas/kabadiwalas
export const useNearbyFeriwalas = (lat, lng) => useData('nearbyFeriwalas', (forceRefresh) => dataService.getNearbyFeriwalas(lat, lng, forceRefresh), { autoRefresh: true, refreshInterval: 30000, dependencies: [lat, lng] });
export const useNearbyKabadiwalas = (lat, lng) => useData('nearbyKabadiwalas', (forceRefresh) => dataService.getNearbyKabadiwalas(lat, lng, forceRefresh), { autoRefresh: true, refreshInterval: 45000, dependencies: [lat, lng] });

// Location hook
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
        setLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
        setLoading(false);
      },
      (error) => {
        setError(error.message);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  useEffect(() => { getCurrentLocation(); }, [getCurrentLocation]);

  return { location, loading, error, refresh: getCurrentLocation };
};

// Notifications hook
export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((notification) => {
    const id = Date.now().toString();
    const newNotification = { ...notification, id, timestamp: new Date() };
    setNotifications(prev => [newNotification, ...prev].slice(0, 50));
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return { notifications, addNotification, removeNotification, clearNotifications };
};
