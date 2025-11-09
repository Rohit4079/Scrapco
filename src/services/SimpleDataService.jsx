import { pricingAPI, healthAPI, handleApiError } from '../utils/simple-api.jsx';

class SimpleDataService {
  constructor() {
    this.cache = {
      prices: {
        paper: 12,
        plastic: 18,
        metal: 44,
        glass: 8,
        cardboard: 10,
        electronics: 25
      },
      lastUpdated: {},
    };

    this.subscribers = {};
    this.refreshIntervals = {};

    this.initializeCache();
  }

  // Initialize cache with default data
  async initializeCache() {
    try {
      await this.refreshPrices();
    } catch (error) {
      console.error('Error initializing cache:', error);
    }
  }

  // Subscribe to data changes
  subscribe(key, callback) {
    if (!this.subscribers[key]) {
      this.subscribers[key] = [];
    }
    this.subscribers[key].push(callback);

    // Return unsubscribe function
    return () => {
      this.subscribers[key] = this.subscribers[key].filter(cb => cb !== callback);
    };
  }

  // Notify subscribers of data changes
  notify(key, data) {
    if (this.subscribers[key]) {
      this.subscribers[key].forEach(callback => callback(data));
    }
  }

  // Check if data is stale (older than maxAge milliseconds)
  isStale(key, maxAge = 5 * 60 * 1000) {
    const lastUpdated = this.cache.lastUpdated[key];
    return !lastUpdated || (Date.now() - lastUpdated) > maxAge;
  }

  // Update cache timestamp
  updateTimestamp(key) {
    this.cache.lastUpdated[key] = Date.now();
  }

  // Pricing management
  async getPrices(forceRefresh = false) {
    try {
      if (forceRefresh || this.isStale('prices', 10 * 60 * 1000)) { // 10 min
        const response = await pricingAPI.getPrices();
        this.cache.prices = response.prices || this.cache.prices;
        this.updateTimestamp('prices');
        this.notify('prices', this.cache.prices);
      }
      return this.cache.prices;
    } catch (error) {
      console.error('Error fetching prices:', error);
      return this.cache.prices;
    }
  }

  async updatePrices(prices) {
    try {
      const response = await pricingAPI.updatePrices(prices);
      this.cache.prices = { ...this.cache.prices, ...prices };
      this.updateTimestamp('prices');
      this.notify('prices', this.cache.prices);
      return this.cache.prices;
    } catch (error) {
      console.error('Error updating prices:', error);
      throw new Error(handleApiError(error));
    }
  }

  // Auto-refresh prices every 10 minutes
  startPriceAutoRefresh() {
    this.stopPriceAutoRefresh();
    this.refreshIntervals.prices = setInterval(() => {
      this.refreshPrices();
    }, 10 * 60 * 1000);
  }

  stopPriceAutoRefresh() {
    if (this.refreshIntervals.prices) {
      clearInterval(this.refreshIntervals.prices);
      delete this.refreshIntervals.prices;
    }
  }

  async refreshPrices() {
    try {
      await this.getPrices(true);
    } catch (error) {
      console.error('Error auto-refreshing prices:', error);
    }
  }

  // Mock data for other services
  async getPickups() {
    return [
      {
        id: '1',
        scrap_type: 'plastic',
        quantity: 5,
        status: 'pending',
        address: '123 Main St',
        created_at: new Date().toISOString()
      }
    ];
  }

  async getNearbyFeriwalas() {
    return [
      {
        id: 'feriwala_1',
        name: 'Raj Kumar',
        rating: 4.8,
        distance: 1.2,
        phone: '+91 9876543210',
        specializes: ['paper', 'plastic', 'metal']
      }
    ];
  }

  async getAnalytics() {
    return {
      total_pickups: 5,
      pending_pickups: 2,
      completed_pickups: 3,
      total_earnings: 450
    };
  }

  // Get cached data without API calls
  getCachedData(key) {
    if (key === 'prices') return this.cache.prices;
    return null;
  }

  // Clear all cache
  clearCache() {
    this.cache = {
      prices: {
        paper: 12,
        plastic: 18,
        metal: 44,
        glass: 8,
        cardboard: 10,
        electronics: 25
      },
      lastUpdated: {},
    };

    Object.keys(this.subscribers).forEach(key => {
      this.notify(key, this.getCachedData(key));
    });
  }

  // Cleanup resources
  cleanup() {
    Object.values(this.refreshIntervals).forEach(interval => clearInterval(interval));
    this.refreshIntervals = {};
    this.subscribers = {};
  }
}

// Export singleton instance
export const dataService = new SimpleDataService();
