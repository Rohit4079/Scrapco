import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowLeft, TrendingUp, BarChart3, DollarSign, RefreshCw, Info } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export function PriceTrends({ onNavigate, onBack }) {
  const [selectedPeriod, setSelectedPeriod] = useState('6M');
  const [selectedItem, setSelectedItem] = useState('all');

  const priceData = {
    '1M': [
      { date: 'Week 1', Paper: 11.8, Plastic: 17.5, Metal: 43.2, 'E-waste': 24.5, Glass: 7.8, Cardboard: 9.8 },
      { date: 'Week 2', Paper: 12.0, Plastic: 17.8, Metal: 43.8, 'E-waste': 24.8, Glass: 8.0, Cardboard: 10.0 },
      { date: 'Week 3', Paper: 11.9, Plastic: 17.6, Metal: 43.5, 'E-waste': 24.6, Glass: 7.9, Cardboard: 9.9 },
      { date: 'Week 4', Paper: 12.2, Plastic: 18.0, Metal: 44.0, 'E-waste': 25.0, Glass: 8.2, Cardboard: 10.2 }
    ],
    '3M': [
      { date: 'Month 1', Paper: 11.5, Plastic: 17.2, Metal: 42.5, 'E-waste': 24.2, Glass: 7.5, Cardboard: 9.5 },
      { date: 'Month 2', Paper: 11.8, Plastic: 17.6, Metal: 43.0, 'E-waste': 24.6, Glass: 7.8, Cardboard: 9.8 },
      { date: 'Month 3', Paper: 12.2, Plastic: 18.0, Metal: 44.0, 'E-waste': 25.0, Glass: 8.2, Cardboard: 10.2 }
    ],
    '6M': [
      { date: 'Jan', Paper: 11, Plastic: 17, Metal: 41, 'E-waste': 24, Glass: 7, Cardboard: 9 },
      { date: 'Feb', Paper: 11.5, Plastic: 17.5, Metal: 42, 'E-waste': 24.5, Glass: 7.5, Cardboard: 9.5 },
      { date: 'Mar', Paper: 11.8, Plastic: 17.2, Metal: 41.5, 'E-waste': 23.8, Glass: 7.2, Cardboard: 9.2 },
      { date: 'Apr', Paper: 12.2, Plastic: 18, Metal: 43, 'E-waste': 25, Glass: 8, Cardboard: 10 },
      { date: 'May', Paper: 11.8, Plastic: 17.8, Metal: 42.5, 'E-waste': 24.8, Glass: 7.8, Cardboard: 9.8 },
      { date: 'Jun', Paper: 12, Plastic: 18.2, Metal: 43.5, 'E-waste': 25.2, Glass: 8.2, Cardboard: 10.2 }
    ],
    '1Y': [
      { date: 'Q1', Paper: 10.8, Plastic: 16.5, Metal: 40, 'E-waste': 23, Glass: 6.5, Cardboard: 8.5 },
      { date: 'Q2', Paper: 11.2, Plastic: 17.0, Metal: 41.5, 'E-waste': 24, Glass: 7.2, Cardboard: 9.2 },
      { date: 'Q3', Paper: 11.8, Plastic: 17.8, Metal: 42.8, 'E-waste': 24.8, Glass: 7.8, Cardboard: 9.8 },
      { date: 'Q4', Paper: 12.2, Plastic: 18.2, Metal: 43.5, 'E-waste': 25.2, Glass: 8.2, Cardboard: 10.2 }
    ]
  };

  const currentPrices = {
    Paper: { price: 12, change: +0.5, trend: 'up' },
    Plastic: { price: 18, change: +0.8, trend: 'up' },
    Metal: { price: 44, change: +1.2, trend: 'up' },
    'E-waste': { price: 25, change: -0.3, trend: 'down' },
    Glass: { price: 8, change: +0.2, trend: 'up' },
    Cardboard: { price: 10, change: +0.4, trend: 'up' }
  };

  const itemColors = {
    Paper: '#3b82f6',
    Plastic: '#10b981',
    Metal: '#f59e0b',
    'E-waste': '#ef4444',
    Glass: '#8b5cf6',
    Cardboard: '#f97316'
  };

  const currentData = priceData[selectedPeriod];
  const itemsToShow = selectedItem === 'all' ? Object.keys(currentPrices) : [selectedItem];

  const getChangeColor = (trend) => (trend === 'up' ? 'text-green-600' : 'text-red-600');
  const getChangeIcon = (trend) => (trend === 'up' ? '↗' : '↘');

  return (
    <div className="min-h-screen bg-blue-50 pb-20">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-blue-700">
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <div>
              <h1>Price Trends</h1>
              <p className="text-blue-100 text-sm">Market price analysis</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="text-white hover:bg-blue-700">
              <RefreshCw className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-blue-700">
              <Info className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Period Selector */}
        <Card>
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium">Time Period</h3>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                Last Updated: 2 hours ago
              </Badge>
            </div>
            <div className="flex gap-2">
              {['1M', '3M', '6M', '1Y'].map((period) => (
                <Button
                  key={period}
                  variant={selectedPeriod === period ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedPeriod(period)}
                  className={selectedPeriod === period
                    ? 'bg-blue-500 text-white'
                    : 'border-blue-200 text-blue-600 hover:bg-blue-50'}
                >
                  {period}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Current Prices */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Current Market Prices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(currentPrices).map(([item, data]) => (
                <div
                  key={item}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedItem === item ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-gray-50 hover:border-blue-300'
                  }`}
                  onClick={() => setSelectedItem(selectedItem === item ? 'all' : item)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-blue-600 font-medium">{item}</p>
                      <p className="text-lg font-bold text-blue-800">₹{data.price}/kg</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs font-medium ${getChangeColor(data.trend)}`}>
                        {getChangeIcon(data.trend)} ₹{Math.abs(data.change)}
                      </p>
                      <p className="text-xs text-gray-500">this week</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Price Trends ({selectedPeriod})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                {selectedItem === 'all' ? (
                  <LineChart data={currentData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} domain={['dataMin - 1', 'dataMax + 1']} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                      formatter={(value, name) => [`₹${value}/kg`, name]}
                    />
                    {itemsToShow.map((item) => (
                      <Line
                        key={item}
                        type="monotone"
                        dataKey={item}
                        stroke={itemColors[item]}
                        strokeWidth={2}
                        dot={{ r: 3 }}
                        activeDot={{ r: 5 }}
                      />
                    ))}
                  </LineChart>
                ) : (
                  <AreaChart data={currentData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} domain={['dataMin - 1', 'dataMax + 1']} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                      formatter={(value) => [`₹${value}/kg`, selectedItem]}
                    />
                    <Area
                      type="monotone"
                      dataKey={selectedItem}
                      stroke={itemColors[selectedItem]}
                      fill={itemColors[selectedItem]}
                      fillOpacity={0.3}
                      strokeWidth={3}
                    />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
