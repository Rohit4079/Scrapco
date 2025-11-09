import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, TrendingUp, TrendingDown, Minus, BarChart3, Calendar } from 'lucide-react';

export function ScrapRates({ onNavigate, onBack }) {
  const scrapRates = [
    {
      category: 'Paper & Cardboard',
      items: [
        { name: 'Newspaper', price: 12, trend: 'up', change: '+0.5' },
        { name: 'Cardboard', price: 10, trend: 'up', change: '+0.3' },
        { name: 'Office Paper', price: 15, trend: 'same', change: '0' },
        { name: 'Books/Magazines', price: 8, trend: 'down', change: '-0.2' },
      ],
    },
    {
      category: 'Plastic',
      items: [
        { name: 'PET Bottles', price: 18, trend: 'up', change: '+1.0' },
        { name: 'Hard Plastic', price: 22, trend: 'up', change: '+0.8' },
        { name: 'Plastic Bags', price: 5, trend: 'same', change: '0' },
        { name: 'Mixed Plastic', price: 12, trend: 'up', change: '+0.3' },
      ],
    },
    {
      category: 'Metal',
      items: [
        { name: 'Iron/Steel', price: 28, trend: 'up', change: '+2.0' },
        { name: 'Aluminum', price: 120, trend: 'up', change: '+5.0' },
        { name: 'Copper', price: 450, trend: 'down', change: '-10' },
        { name: 'Brass', price: 350, trend: 'up', change: '+8.0' },
      ],
    },
    {
      category: 'E-Waste',
      items: [
        { name: 'Mobile Phones', price: 150, trend: 'up', change: '+10' },
        { name: 'Laptops', price: 500, trend: 'up', change: '+20' },
        { name: 'Batteries', price: 45, trend: 'same', change: '0' },
        { name: 'Cables/Wires', price: 80, trend: 'up', change: '+5.0' },
      ],
    },
    {
      category: 'Glass',
      items: [
        { name: 'Clear Glass', price: 4, trend: 'same', change: '0' },
        { name: 'Colored Glass', price: 3, trend: 'same', change: '0' },
        { name: 'Bottles', price: 5, trend: 'up', change: '+0.2' },
      ],
    },
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-emerald-600" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return <Minus className="h-4 w-4 text-slate-400" />;
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up':
        return 'text-emerald-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-slate-400';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-indigo-700">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div className="flex-1">
            <h1>Scrap Rates</h1>
            <p className="text-indigo-100 text-sm">Current market prices</p>
          </div>
          <Button variant="ghost" size="icon" className="text-white hover:bg-indigo-700">
            <Calendar className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="p-4">
        {/* Last Updated */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-indigo-800">
            <strong>Last Updated:</strong> Today,{' '}
            {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
          </p>
          <p className="text-xs text-indigo-600 mt-1">Prices updated every 6 hours</p>
        </div>

        {/* Price Trends Button */}
        <Button onClick={() => onNavigate('priceTrends')} className="w-full mb-4 bg-indigo-600 hover:bg-indigo-700">
          <BarChart3 className="h-4 w-4 mr-2" />
          View Price Trends & History
        </Button>

        {/* Categories */}
        <div className="space-y-4">
          {scrapRates.map((category) => (
            <Card key={category.category}>
              <CardHeader>
                <CardTitle className="text-lg">{category.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-slate-800">{item.name}</p>
                        <p className="text-sm text-slate-500">Per kg</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="font-semibold text-slate-900">₹{item.price}</p>
                          <div className="flex items-center gap-1">
                            {getTrendIcon(item.trend)}
                            <p className={`text-xs ${getTrendColor(item.trend)}`}>{item.change}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Note */}
        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-800">
            <strong>Note:</strong> Prices may vary based on quality, quantity, and location. Final rates will be
            confirmed by the Feriwala during pickup.
          </p>
        </div>
      </div>
    </div>
  );
}
