import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  Star, 
  Truck, 
  Clock, 
  CheckCircle 
} from 'lucide-react';

export function TrackFeriwala({ onNavigate, onBack }) {
  const [currentStatus, setCurrentStatus] = useState('en_route');

  const statusSteps = [
    { id: 'confirmed', label: 'Pickup Confirmed', icon: CheckCircle, completed: true },
    { id: 'en_route', label: 'Feriwala En Route', icon: Truck, completed: currentStatus !== 'confirmed' },
    { id: 'arrived', label: 'Feriwala Arrived', icon: MapPin, completed: ['arrived', 'picked_up'].includes(currentStatus) },
    { id: 'picked_up', label: 'Pickup Completed', icon: CheckCircle, completed: currentStatus === 'picked_up' },
  ];

  const currentFeriwala = {
    name: 'Amit Singh',
    phone: '+91 9876543211',
    rating: 4.8,
    estimatedTime: '15 mins',
    vehicle: 'KA-01-AB-1234',
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-white hover:bg-indigo-700"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <h1>Track Pickup</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Live Map */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Live Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center mb-4 relative">
              <div className="text-center text-gray-500">
                <MapPin className="h-8 w-8 mx-auto mb-2" />
                <p>Live map with route</p>
                <p className="text-sm">Feriwala location tracking</p>
              </div>
              {/* Mock feriwala marker */}
              <div className="absolute top-4 right-4 bg-teal-600 p-2 rounded-full">
                <Truck className="h-4 w-4 text-white" />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="bg-teal-600 p-2 rounded-full">
                  <Truck className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="font-medium">Feriwala is on the way</p>
                  <p className="text-sm text-slate-600">
                    ETA: {currentFeriwala.estimatedTime}
                  </p>
                </div>
              </div>
              <Badge className="bg-teal-600">Live</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Status Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Pickup Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {statusSteps.map((step, index) => (
                <div key={step.id} className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-full ${
                      step.completed ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <step.icon
                      className={`h-4 w-4 ${
                        step.completed ? 'text-white' : 'text-slate-500'
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <p
                      className={`font-medium ${
                        step.completed ? 'text-emerald-600' : 'text-slate-500'
                      }`}
                    >
                      {step.label}
                    </p>
                    {step.id === currentStatus && (
                      <p className="text-sm text-indigo-600">Current status</p>
                    )}
                  </div>
                  {index < statusSteps.length - 1 && (
                    <div
                      className={`w-px h-8 ml-6 ${
                        step.completed ? 'bg-emerald-600' : 'bg-slate-300'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Feriwala Details */}
        <Card>
          <CardHeader>
            <CardTitle>Your Feriwala</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                <Truck className="h-6 w-6 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{currentFeriwala.name}</p>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm">{currentFeriwala.rating}</span>
                  <span className="text-sm text-gray-500">
                    • {currentFeriwala.vehicle}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Call Feriwala
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                ETA: {currentFeriwala.estimatedTime}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pickup Details */}
        <Card>
          <CardHeader>
            <CardTitle>Pickup Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Scrap Type:</span>
                <span>Paper</span>
              </div>
              <div className="flex justify-between">
                <span>Quantity:</span>
                <span>5 kg</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Amount:</span>
                <span>₹60</span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span>Pickup Address:</span>
                <span className="text-right text-sm">
                  123 MG Road, Bangalore
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            className="w-full bg-indigo-600 hover:bg-indigo-700"
            onClick={() => setCurrentStatus('picked_up')}
          >
            Confirm Pickup Completed
          </Button>
          <Button
            variant="outline"
            className="w-full border-slate-300 hover:bg-slate-100"
            onClick={() => onNavigate('payment')}
          >
            View Payment Details
          </Button>
        </div>
      </div>
    </div>
  );
}
