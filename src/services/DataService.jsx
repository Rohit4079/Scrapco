import { 
  pickupAPI, 
  pricingAPI, 
  inventoryAPI, 
  earningsAPI, 
  discoveryAPI,
  analyticsAPI,
  handleApiError 
} from '../utils/api.jsx';

class DataService {
  constructor() {
    this.cache = {
      pickups: [],
      prices: {},
      inventory: [],
      earnings: [],
      analytics: {},
      nearbyFeriwalas: [],
      nearbyKabadiwalas: [],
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

  // Pickup requests
  async getPickups(forceRefresh = false) {
    try {
      if (forceRefresh || this.isStale('pickups')) {
        const response = await pickupAPI.getPickups();
        this.cache.pickups = response.pickups || [];
        this.updateTimestamp('pickups');
        this.notify('pickups', this.cache.pickups);
      }
      return this.cache.pickups;
    } catch (error) {
      console.error('Error fetching pickups:', error);
      throw new Error(handleApiError(error));
    }
  }

  async createPickup(pickupData) {
    try {
      const response = await pickupAPI.createPickup(pickupData);
      this.cache.pickups.unshift(response.pickup);
      this.updateTimestamp('pickups');
      this.notify('pickups', this.cache.pickups);
      return response.pickup;
    } catch (error) {
      console.error('Error creating pickup:', error);
      throw new Error(handleApiError(error));
    }
  }

  async updatePickupStatus(pickupId, status, feriwalaId) {
    try {
      const response = await pickupAPI.updatePickupStatus(pickupId, status, feriwalaId);
      const index = this.cache.pickups.findIndex(p => p.id === pickupId);
      if (index !== -1) {
        this.cache.pickups[index] = response.pickup;
        this.notify('pickups', this.cache.pickups);
      }
      return response.pickup;
    } catch (error) {
      console.error('Error updating pickup status:', error);
      throw new Error(handleApiError(error));
    }
  }

  // Prices
  async getPrices(forceRefresh = false) {
    try {
      if (forceRefresh || this.isStale('prices', 10 * 60 * 1000)) {
        const response = await pricingAPI.getPrices();
        this.cache.prices = response.prices || {};
        this.updateTimestamp('prices');
        this.notify('prices', this.cache.prices);
      }
      return this.cache.prices;
    } catch (error) {
      console.error('Error fetching prices:', error);
      throw new Error(handleApiError(error));
    }
  }

  async updatePrices(prices) {
    try {
      const response = await pricingAPI.updatePrices(prices);
      this.cache.prices = response.prices;
      this.updateTimestamp('prices');
      this.notify('prices', this.cache.prices);
      return response.prices;
    } catch (error) {
      console.error('Error updating prices:', error);
      throw new Error(handleApiError(error));
    }
  }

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

  // Inventory
  async getInventory(forceRefresh = false) {
    try {
      if (forceRefresh || this.isStale('inventory')) {
        const response = await inventoryAPI.getInventory();
        this.cache.inventory = response.inventory || [];
        this.updateTimestamp('inventory');
        this.notify('inventory', this.cache.inventory);
      }
      return this.cache.inventory;
    } catch (error) {
      console.error('Error fetching inventory:', error);
      throw new Error(handleApiError(error));
    }
  }

  async addInventoryItem(inventoryData) {
    try {
      const response = await inventoryAPI.addInventory(inventoryData);
      this.cache.inventory.unshift(response.inventory);
      this.updateTimestamp('inventory');
      this.notify('inventory', this.cache.inventory);
      return response.inventory;
    } catch (error) {
      console.error('Error adding inventory item:', error);
      throw new Error(handleApiError(error));
    }
  }

  // Earnings
  async getEarnings(forceRefresh = false) {
    try {
      if (forceRefresh || this.isStale('earnings')) {
        const response = await earningsAPI.getEarnings();
        this.cache.earnings = response.earnings || [];
        this.updateTimestamp('earnings');
        this.notify('earnings', { earnings: this.cache.earnings, total: response.total });
      }
      return { earnings: this.cache.earnings, total: response.total || 0 };
    } catch (error) {
      console.error('Error fetching earnings:', error);
      throw new Error(handleApiError(error));
    }
  }

  async recordEarning(earningData) {
    try {
      const response = await earningsAPI.recordEarning(earningData);
      this.cache.earnings.unshift(response.earning);
      this.updateTimestamp('earnings');
      const total = this.cache.earnings.reduce((sum, e) => sum + (e.amount || 0), 0);
      this.notify('earnings', { earnings: this.cache.earnings, total });
      return response.earning;
    } catch (error) {
      console.error('Error recording earning:', error);
      throw new Error(handleApiError(error));
    }
  }

  // Analytics
  async getAnalytics(forceRefresh = false) {
    try {
      if (forceRefresh || this.isStale('analytics', 15 * 60 * 1000)) {
        const response = await analyticsAPI.getDashboardAnalytics();
        this.cache.analytics = response.analytics || {};
        this.updateTimestamp('analytics');
        this.notify('analytics', this.cache.analytics);
      }
      return this.cache.analytics;
    } catch (error) {
      console.error('Error fetching analytics:', error);
      throw new Error(handleApiError(error));
    }
  }

  // Discovery
  async getNearbyFeriwalas(lat, lng, forceRefresh = false) {
    try {
      if (forceRefresh || this.isStale('nearbyFeriwalas', 5 * 60 * 1000)) {
        const response = await discoveryAPI.getNearbyFeriwalas(lat, lng);
        this.cache.nearbyFeriwalas = response.feriwalas || [];
        this.updateTimestamp('nearbyFeriwalas');
        this.notify('nearbyFeriwalas', this.cache.nearbyFeriwalas);
      }
      return this.cache.nearbyFeriwalas;
    } catch (error) {
      console.error('Error fetching nearby feriwalas:', error);
      throw new Error(handleApiError(error));
    }
  }

  async getNearbyKabadiwalas(lat, lng, forceRefresh = false) {
    try {
      if (forceRefresh || this.isStale('nearbyKabadiwalas', 5 * 60 * 1000)) {
        const response = await discoveryAPI.getNearbyKabadiwalas(lat, lng);
        this.cache.nearbyKabadiwalas = response.kabadiwalas || [];
        this.updateTimestamp('nearbyKabadiwalas');
        this.notify('nearbyKabadiwalas', this.cache.nearbyKabadiwalas);
      }
      return this.cache.nearbyKabadiwalas;
    } catch (error) {
      console.error('Error fetching nearby kabadiwalas:', error);
      throw new Error(handleApiError(error));
    }
  }

  // Get cached data
  getCachedData(key) {
    return this.cache[key];
  }

  // Clear all cache
  clearCache() {
    this.cache = {
      pickups: [],
      prices: {},
      inventory: [],
      earnings: [],
      analytics: {},
      nearbyFeriwalas: [],
      nearbyKabadiwalas: [],
      lastUpdated: {},
    };

    Object.keys(this.subscribers).forEach(key => {
      this.notify(key, this.getCachedData(key));
    });
  }

  // Cleanup
  cleanup() {
    Object.values(this.refreshIntervals).forEach(interval => clearInterval(interval));
    this.refreshIntervals = {};
    this.subscribers = {};
  }
}

// Export singleton instance
export const dataService = new DataService();
