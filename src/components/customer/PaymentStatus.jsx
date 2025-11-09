import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowLeft, CheckCircle, CreditCard, Download, Eye } from 'lucide-react';
import { mockPickupRequests, mockTransactions } from '../../data/mockData';

export function PaymentStatus({ onNavigate, onBack }) {
  const allPickups = mockPickupRequests;
  const totalEarnings = mockTransactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen bg-blue-50 pb-20">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-white hover:bg-blue-700"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <h1>Payment & History</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-sm text-gray-600">Total Earned</p>
              <p className="text-xl text-green-600">₹{totalEarnings}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-sm text-gray-600">Total Pickups</p>
              <p className="text-xl text-blue-600">{allPickups.length}</p>
            </CardContent>
          </Card>
        </div>

        {/* Current Pickup Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Current Pickup Payment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-blue-50 rounded-lg mb-4">
              <div className="flex items-center justify-between mb-2">
                <span>Paper - 5kg</span>
                <Badge className="bg-green-500">Completed</Badge>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Amount:</span>
                  <span>₹60</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform Fee:</span>
                  <span>₹6</span>
                </div>
                <div className="flex justify-between border-t pt-1">
                  <span>You Received:</span>
                  <span className="font-medium">₹54</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="font-medium text-green-700">Payment Completed</p>
                <p className="text-sm text-gray-600">
                  Paid via UPI on {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pickup History */}
        <Card>
          <CardHeader>
            <CardTitle>Pickup History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {allPickups.map((pickup) => (
                <div key={pickup.id} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">
                        {pickup.scrapType} - {pickup.quantity}kg
                      </p>
                      <p className="text-sm text-gray-500">
                        {pickup.createdAt.toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₹{pickup.totalPrice}</p>
                      <Badge
                        variant={pickup.status === 'completed' ? 'default' : 'secondary'}
                        className={pickup.status === 'completed' ? 'bg-green-500' : ''}
                      >
                        {pickup.status}
                      </Badge>
                    </div>
                  </div>

                  {pickup.feriwaladName && (
                    <p className="text-sm text-gray-600 mb-2">
                      Feriwala: {pickup.feriwaladName}
                    </p>
                  )}

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      Details
                    </Button>
                    {pickup.status === 'completed' && (
                      <Button variant="outline" size="sm" className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        Receipt
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Commission Info */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Commission</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Platform Fee:</span>
                  <span>10% of pickup value</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Processing:</span>
                  <span>₹2 per transaction</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span>Total Commission Paid:</span>
                  <span className="font-medium">
                    ₹{mockTransactions.reduce((sum, t) => sum + t.commission, 0)}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Commission is automatically deducted from your earnings
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
