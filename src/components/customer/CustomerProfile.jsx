import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Bell, 
  Settings, 
  Star, 
  Award,
  Edit,
  Gift,
  Trophy,
  MessageCircle,
  HelpCircle,
  LogOut
} from 'lucide-react';

export function CustomerProfile({ onNavigate, onBack }) {
  const userStats = {
    totalPickups: 12,
    totalEarnings: 1240,
    memberSince: 'Jan 2024',
    rating: 4.7
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-indigo-700">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <h1>Profile</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h2>Rajesh Kumar</h2>
                <p className="text-slate-600">Customer</p>
                <div className="flex items-center gap-2 mt-1">
                  <Star className="h-4 w-4 text-amber-500" />
                  <span className="text-sm">{userStats.rating}</span>
                  <Badge variant="secondary" className="ml-2 bg-indigo-100 text-indigo-700">
                    {userStats.memberSince}
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-lg text-indigo-600">{userStats.totalPickups}</p>
                <p className="text-sm text-slate-600">Pickups</p>
              </div>
              <div>
                <p className="text-lg text-emerald-600">₹{userStats.totalEarnings}</p>
                <p className="text-sm text-slate-600">Earned</p>
              </div>
              <div>
                <p className="text-lg text-amber-600">{userStats.rating}</p>
                <p className="text-sm text-slate-600">Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value="Rajesh Kumar" readOnly />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  id="email"
                  value="rajesh@example.com"
                  className="pl-10"
                  readOnly
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  id="phone"
                  value="+91 9876543210"
                  className="pl-10"
                  readOnly
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  id="address"
                  value="123 MG Road, Bangalore"
                  className="pl-10"
                  readOnly
                />
              </div>
            </div>
            
            <Button 
              variant="outline" 
              className="w-full border-indigo-300"
              onClick={() => onNavigate('editProfile')}
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 border-slate-300"
              onClick={() => onNavigate('editProfile')}
            >
              <Edit className="h-5 w-5" />
              Edit Profile
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 border-slate-300"
              onClick={() => onNavigate('referEarn')}
            >
              <Gift className="h-5 w-5" />
              Refer & Earn
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 border-slate-300"
              onClick={() => onNavigate('loyalty')}
            >
              <Trophy className="h-5 w-5" />
              Loyalty Program
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 border-slate-300"
              onClick={() => onNavigate('settings')}
            >
              <Settings className="h-5 w-5" />
              Settings & Preferences
            </Button>
          </CardContent>
        </Card>

        {/* Support & Help */}
        <Card>
          <CardHeader>
            <CardTitle>Support & Help</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 border-slate-300"
              onClick={() => onNavigate('chatbot')}
            >
              <MessageCircle className="h-5 w-5" />
              AI Assistant (24/7)
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 border-slate-300"
              onClick={() => onNavigate('support')}
            >
              <HelpCircle className="h-5 w-5" />
              Help & Support Center
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 border-slate-300"
              onClick={() => onNavigate('payment')}
            >
              <Award className="h-5 w-5" />
              Transaction History
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                  <Award className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Pickup completed successfully</p>
                  <p className="text-xs text-slate-500">Paper - 5kg • ₹60</p>
                </div>
                <span className="text-xs text-slate-400">Today</span>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded">
                <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                  <Star className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Rated Feriwala Amit Singh</p>
                  <p className="text-xs text-slate-500">5 stars • Excellent service</p>
                </div>
                <span className="text-xs text-slate-400">Today</span>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded">
                <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                  <Bell className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Price update notification</p>
                  <p className="text-xs text-slate-500">Metal prices increased to ₹45/kg</p>
                </div>
                <span className="text-xs text-slate-400">Yesterday</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <Button variant="destructive" className="w-full">
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
