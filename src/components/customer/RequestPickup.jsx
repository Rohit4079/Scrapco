import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowLeft, FileText, Recycle, Wrench, Smartphone, Plus, Minus } from 'lucide-react';
import { scrapTypes } from '../../data/mockData';

export function RequestPickup({ onNavigate, onBack }) {
  const [selectedScrap, setSelectedScrap] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState('');

  const iconMap = {
    FileText,
    Recycle,
    Wrench,
    Smartphone,
  };

  const selectedScrapType = scrapTypes.find((s) => s.id === selectedScrap);
  const totalPrice = selectedScrapType ? selectedScrapType.pricePerKg * quantity : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to track screen after submitting pickup request
    onNavigate('track');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-indigo-700">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <h1>Request Pickup</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Scrap Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Scrap Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {scrapTypes.map((scrap) => {
                  const IconComponent = iconMap[scrap.icon];
                  return (
                    <div
                      key={scrap.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        selectedScrap === scrap.id
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-slate-300 hover:border-indigo-400'
                      }`}
                      onClick={() => setSelectedScrap(scrap.id)}
                    >
                      <div className="flex flex-col items-center text-center">
                        <IconComponent className="h-8 w-8 mb-2 text-indigo-600" />
                        <p className="font-medium">{scrap.name}</p>
                        <p className="text-sm text-slate-600">₹{scrap.pricePerKg}/kg</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quantity Selection */}
          {selectedScrap && (
            <Card>
              <CardHeader>
                <CardTitle>Quantity (kg)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <div className="text-center">
                    <Input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 text-center"
                      min={1}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="mt-4 text-center">
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    Total: ₹{totalPrice}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Pickup Address */}
          <Card>
            <CardHeader>
              <CardTitle>Pickup Address</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="address">Full Address</Label>
                  <Input
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter your complete address"
                    required
                  />
                </div>
                <Button variant="outline" className="w-full">
                  Use Current Location
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Summary & Submit */}
          {selectedScrap && address && (
            <Card>
              <CardHeader>
                <CardTitle>Pickup Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Scrap Type:</span>
                    <span>{selectedScrapType?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quantity:</span>
                    <span>{quantity} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rate:</span>
                    <span>₹{selectedScrapType?.pricePerKg}/kg</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span>Total Amount:</span>
                    <span>₹{totalPrice}</span>
                  </div>
                </div>
                <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700">
                  Request Pickup
                </Button>
              </CardContent>
            </Card>
          )}
        </form>
      </div>
    </div>
  );
}
