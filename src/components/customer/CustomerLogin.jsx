import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent } from '../ui/card';
import { ArrowLeft, Phone, Mail, Lock, User, MapPin, Recycle, Shield, ArrowRight, CheckCircle } from 'lucide-react';

export function CustomerLogin({ onLogin, onBack }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [loginMethod, setLoginMethod] = useState('phone');

  const [formData, setFormData] = useState({
    phone: '',
    email: '',
    password: '',
    name: '',
    address: '',
  });

  const pages = [
    {
      id: 'welcome',
      title: 'Welcome to ScrapCo',
      subtitle: 'Your trusted scrap collection partner'
    },
    {
      id: 'features',
      title: 'Why Choose Us?',
      subtitle: 'Experience hassle-free scrap management'
    },
    {
      id: 'login',
      title: 'Login to Continue',
      subtitle: 'Access your account to book pickups'
    },
    {
      id: 'signup',
      title: 'Create Account',
      subtitle: 'Join thousands of satisfied customers'
    }
  ];

  const handleNextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    onLogin();
  };

  const handleSignup = (e) => {
    e.preventDefault();
    onLogin();
  };

  const renderWelcomePage = () => (
    <div className="text-center space-y-6">
      {/* Logo and Brand */}
      <div className="space-y-4">
        <div className="mx-auto w-32 h-32 bg-gradient-to-br from-[#98FF98] via-emerald-500 to-[#ADD8E6] rounded-2xl flex items-center justify-center shadow-lg">
          <div className="text-center">
            <Recycle className="h-12 w-12 text-white mx-auto mb-1" />
            <div className="text-white font-bold text-lg leading-tight">
              <div>SCRAP</div>
              <div className="text-sm">CO</div>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-emerald-800">ScrapCo</h1>
          <p className="text-emerald-600 font-medium">Smart Scrap Collection</p>
        </div>
      </div>
      <div className="space-y-4">
        <p className="text-gray-600 text-lg">
          Turn your waste into wealth with India's most trusted scrap collection platform
        </p>
        <div className="space-y-3 text-left">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-gray-700">Instant pickup booking</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-gray-700">Best market rates guaranteed</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-gray-700">Real-time tracking</span>
          </div>
        </div>
      </div>
      <Button 
        onClick={handleNextPage}
        className="w-full bg-gradient-to-r from-[#98FF98] to-emerald-500 hover:from-emerald-500 hover:to-[#ADD8E6] text-white"
      >
        Get Started
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );

  const renderFeaturesPage = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-emerald-800">Why Choose ScrapCo?</h2>
        <p className="text-gray-600">Experience the difference with our premium service</p>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-[#98FF98]/20 to-emerald-50 rounded-lg border border-emerald-200">
          <div className="w-10 h-10 bg-gradient-to-br from-[#98FF98] to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-emerald-800">Secure & Reliable</h3>
            <p className="text-sm text-gray-600">Verified collectors with background checks and insurance coverage</p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
          <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
            <CheckCircle className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-emerald-800">Best Prices</h3>
            <p className="text-sm text-gray-600">Get the highest market rates with transparent pricing</p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-[#ADD8E6]/30 to-sky-50 rounded-lg border border-sky-200">
          <div className="w-10 h-10 bg-gradient-to-br from-[#ADD8E6] to-sky-500 rounded-full flex items-center justify-center flex-shrink-0">
            <MapPin className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-sky-800">Doorstep Service</h3>
            <p className="text-sm text-gray-600">Convenient pickup from your location at your preferred time</p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button 
          variant="outline" 
          onClick={handlePrevPage}
          className="flex-1 border-emerald-300 hover:bg-emerald-50"
        >
          Back
        </Button>
        <Button 
          onClick={handleNextPage}
          className="flex-1 bg-gradient-to-r from-[#98FF98] to-emerald-500 hover:from-emerald-500 hover:to-[#ADD8E6] text-white"
        >
          Continue
        </Button>
      </div>
    </div>
  );

  const renderLoginPage = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-emerald-800">Welcome Back!</h2>
        <p className="text-gray-600">Login to book your scrap pickup</p>
      </div>

      {/* Login Method Toggle */}
      <div className="flex bg-gray-100 p-1 rounded-lg">
        <button
          type="button"
          onClick={() => setLoginMethod('phone')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            loginMethod === 'phone'
              ? 'bg-white text-emerald-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <Phone className="h-4 w-4 inline mr-2" />
          Phone
        </button>
        <button
          type="button"
          onClick={() => setLoginMethod('email')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            loginMethod === 'email'
              ? 'bg-white text-emerald-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <Mail className="h-4 w-4 inline mr-2" />
          Email
        </button>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        {loginMethod === 'phone' ? (
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="phone"
                type="tel"
                placeholder="+91 9876543210"
                className="pl-10"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                className="pl-10"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              className="pl-10"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="flex gap-3">
          <Button 
            type="button"
            variant="outline" 
            onClick={handlePrevPage}
            className="flex-1 border-emerald-300 hover:bg-emerald-50"
          >
            Back
          </Button>
          <Button 
            type="submit" 
            className="flex-1 bg-gradient-to-r from-[#98FF98] to-emerald-500 hover:from-emerald-500 hover:to-[#ADD8E6] text-white"
          >
            Login
          </Button>
        </div>
      </form>

      <div className="text-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{' '}
          <button 
            type="button"
            onClick={() => setCurrentPage(3)}
            className="text-emerald-600 hover:underline font-medium"
          >
            Sign up here
          </button>
        </p>
      </div>
    </div>
  );

  const renderSignupPage = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-emerald-800">Create Account</h2>
        <p className="text-gray-600">Join thousands of satisfied customers</p>
      </div>

      <form onSubmit={handleSignup} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="signup-name">Full Name</Label>
          <div className="relative">
            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="signup-name"
              type="text"
              placeholder="Enter your full name"
              className="pl-10"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="signup-phone">Phone Number</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="signup-phone"
              type="tel"
              placeholder="+91 9876543210"
              className="pl-10"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="signup-email">Email Address</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="signup-email"
              type="email"
              placeholder="your@email.com"
              className="pl-10"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="signup-address">Address</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="signup-address"
              type="text"
              placeholder="Enter your address"
              className="pl-10"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="signup-password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="signup-password"
              type="password"
              placeholder="Create a secure password"
              className="pl-10"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="flex gap-3">
          <Button 
            type="button"
            variant="outline" 
            onClick={() => setCurrentPage(2)}
            className="flex-1 border-emerald-300 hover:bg-emerald-50"
          >
            Back to Login
          </Button>
          <Button 
            type="submit" 
            className="flex-1 bg-gradient-to-r from-[#98FF98] to-emerald-500 hover:from-emerald-500 hover:to-[#ADD8E6] text-white"
          >
            Create Account
          </Button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#98FF98]/20 via-emerald-50 to-[#ADD8E6]/20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#98FF98] via-emerald-500 to-[#ADD8E6] text-white p-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-emerald-600/50">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div>
            <h1 className="font-medium">Customer</h1>
            <p className="text-emerald-100 text-sm">{pages[currentPage].subtitle}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4">
        <div className="max-w-md mx-auto">
          <Card className="mb-6">
            <CardContent className="p-6">
              {currentPage === 0 && renderWelcomePage()}
              {currentPage === 1 && renderFeaturesPage()}
              {currentPage === 2 && renderLoginPage()}
              {currentPage === 3 && renderSignupPage()}
            </CardContent>
          </Card>

          {/* Page Navigation */}
          <div className="flex items-center justify-center space-x-4">
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentPage
                    ? 'bg-emerald-600 scale-125'
                    : 'bg-emerald-300 hover:bg-emerald-400'
                }`}
              />
            ))}
          </div>

          {/* Page Names */}
          <div className="flex justify-center mt-4">
            <div className="flex space-x-6 text-xs text-gray-600">
              {pages.map((page, index) => (
                <button
                  key={page.id}
                  onClick={() => setCurrentPage(index)}
                  className={`transition-colors ${
                    index === currentPage ? 'text-emerald-600 font-medium' : 'hover:text-emerald-500'
                  }`}
                >
                  {page.id === 'welcome' ? 'Welcome' : 
                   page.id === 'features' ? 'Features' :
                   page.id === 'login' ? 'Login' : 'Sign Up'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
