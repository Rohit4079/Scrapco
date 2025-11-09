export const scrapTypes = [
  { id: '1', name: 'Paper', icon: 'FileText', pricePerKg: 12 },
  { id: '2', name: 'Plastic', icon: 'Recycle', pricePerKg: 18 },
  { id: '3', name: 'Metal', icon: 'Wrench', pricePerKg: 45 },
  { id: '4', name: 'E-Waste', icon: 'Smartphone', pricePerKg: 35 },
];

export const mockUsers = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh@example.com',
    phone: '+91 9876543210',
    role: 'customer'
  },
  {
    id: '2',
    name: 'Amit Singh',
    email: 'amit@example.com',
    phone: '+91 9876543211',
    role: 'feriwala'
  },
  {
    id: '3',
    name: 'Ramesh Kumar',
    email: 'ramesh@example.com',
    phone: '+91 9876543214',
    role: 'kabadiwala'
  },
  {
    id: '4',
    name: 'Warehouse Manager',
    email: 'warehouse@example.com',
    phone: '+91 9876543212',
    role: 'godam'
  },
];

export const mockPickupRequests = [
  {
    id: '1',
    customerId: '1',
    customerName: 'Rajesh Kumar',
    customerPhone: '+91 9876543210',
    customerAddress: '123 MG Road, Bangalore',
    scrapType: 'Paper',
    quantity: 5,
    totalPrice: 60,
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    customerId: '1',
    customerName: 'Priya Sharma',
    customerPhone: '+91 9876543220',
    customerAddress: '456 Brigade Road, Bangalore',
    scrapType: 'Plastic',
    quantity: 3,
    totalPrice: 54,
    status: 'accepted',
    feriwaladId: '2',
    feriwaladName: 'Amit Singh',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    customerId: '1',
    customerName: 'Suresh Patel',
    customerPhone: '+91 9876543230',
    customerAddress: '789 Commercial Street, Bangalore',
    scrapType: 'Metal',
    quantity: 2,
    totalPrice: 90,
    status: 'completed',
    feriwaladId: '2',
    feriwaladName: 'Amit Singh',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const mockTransactions = [
  {
    id: '1',
    pickupId: '3',
    amount: 90,
    commission: 9,
    status: 'completed',
    createdAt: new Date()
  },
  {
    id: '2',
    pickupId: '2',
    amount: 54,
    commission: 5.4,
    status: 'pending',
    createdAt: new Date()
  }
];

export const mockNearbyFeriwalas = [
  { id: '1', name: 'Amit Singh', distance: '0.5 km', rating: 4.8, lat: 12.9716, lng: 77.5946 },
  { id: '2', name: 'Ravi Kumar', distance: '1.2 km', rating: 4.5, lat: 12.9726, lng: 77.5956 },
  { id: '3', name: 'Sunil Yadav', distance: '2.1 km', rating: 4.6, lat: 12.9736, lng: 77.5966 }
];

export const mockAnalytics = {
  totalScrapCollected: 2847,
  totalRevenue: 45670,
  activeFeriwalas: 23,
  totalCustomers: 156,
  thisMonthGrowth: 15.3
};

export const mockKabadiwalaDeliveries = [
  {
    id: '1',
    feriwaladName: 'Amit Singh',
    feriwaladPhone: '+91 9876543210',
    items: [
      { type: 'Paper', quantity: 15, pricePerKg: 12, total: 180 },
      { type: 'Plastic', quantity: 8, pricePerKg: 18, total: 144 }
    ],
    totalValue: 324,
    status: 'received',
    deliveryTime: '2 hours ago',
    location: 'MG Road, Bangalore'
  },
  {
    id: '2',
    feriwaladName: 'Ravi Kumar',
    feriwaladPhone: '+91 9876543211',
    items: [
      { type: 'Metal', quantity: 12, pricePerKg: 45, total: 540 }
    ],
    totalValue: 540,
    status: 'verified',
    deliveryTime: '4 hours ago',
    location: 'Brigade Road, Bangalore'
  }
];

export const mockInventoryItems = [
  {
    id: '1',
    type: 'Paper',
    category: 'paper',
    currentStock: 145,
    unit: 'kg',
    avgPurchasePrice: 12,
    currentMarketPrice: 15,
    totalValue: 2175,
    trend: 'up',
    lowStockWarning: false
  },
  {
    id: '2',
    type: 'Plastic Bottles',
    category: 'plastic',
    currentStock: 89,
    unit: 'kg',
    avgPurchasePrice: 18,
    currentMarketPrice: 22,
    totalValue: 1958,
    trend: 'up',
    lowStockWarning: false
  },
  {
    id: '3',
    type: 'Scrap Metal',
    category: 'metal',
    currentStock: 67,
    unit: 'kg',
    avgPurchasePrice: 45,
    currentMarketPrice: 48,
    totalValue: 3216,
    trend: 'stable',
    lowStockWarning: false
  }
];
