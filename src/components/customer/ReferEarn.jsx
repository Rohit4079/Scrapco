import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Gift, Copy, Share2, Users, IndianRupee, Trophy, CheckCircle } from 'lucide-react';
import { Input } from '../ui/input';

export function ReferEarn({ onNavigate, onBack }) {
  const referralCode = 'RAJESH2024';
  const [copied, setCopied] = useState(false);

  const stats = {
    totalReferrals: 8,
    successfulReferrals: 5,
    totalEarnings: 500,
    pendingEarnings: 300,
  };

  const referralHistory = [
    { name: 'Amit Singh', status: 'completed', amount: 100, date: '2024-01-15' },
    { name: 'Priya Sharma', status: 'completed', amount: 100, date: '2024-01-10' },
    { name: 'Rahul Verma', status: 'pending', amount: 100, date: '2024-01-20' },
    { name: 'Sneha Patel', status: 'completed', amount: 100, date: '2024-01-05' },
    { name: 'Vikram Kumar', status: 'pending', amount: 100, date: '2024-01-22' },
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    const message = `Join Scrap-Kart and get ₹100 off on your first pickup! Use my referral code: ${referralCode}`;
    if (navigator.share) {
      navigator.share({
        title: 'Join Scrap-Kart',
        text: message,
      });
    } else {
      alert('Sharing: ' + message);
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
          <div>
            <h1>Refer & Earn</h1>
            <p className="text-indigo-100 text-sm">Invite friends, earn rewards</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* How it Works */}
        <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-4">
              <Gift className="h-8 w-8" />
              <div>
                <h2 className="text-xl">Earn ₹100 per referral!</h2>
                <p className="text-indigo-100 text-sm">Your friend gets ₹100 off too</p>
              </div>
            </div>

            <div className="space-y-3 mt-6">
              <div className="flex items-start gap-3">
                <div className="bg-white/20 rounded-full p-1 mt-0.5">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium">Share your code</p>
                  <p className="text-sm text-indigo-100">Send your unique code to friends</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-white/20 rounded-full p-1 mt-0.5">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium">Friend completes pickup</p>
                  <p className="text-sm text-indigo-100">They get ₹100 off their first order</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-white/20 rounded-full p-1 mt-0.5">
                  <IndianRupee className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium">You both earn</p>
                  <p className="text-sm text-indigo-100">Get ₹100 credited to your wallet</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Referral Code */}
        <Card>
          <CardHeader>
            <CardTitle>Your Referral Code</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Input
                value={referralCode}
                readOnly
                className="text-center text-xl font-mono tracking-wider"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={handleCopyCode}
                className="border-indigo-300"
              >
                {copied ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Code
                  </>
                )}
              </Button>
              <Button
                onClick={handleShare}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="pt-6 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-indigo-600" />
              <p className="text-2xl font-semibold text-slate-800">{stats.totalReferrals}</p>
              <p className="text-sm text-slate-600">Total Referrals</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Trophy className="h-8 w-8 mx-auto mb-2 text-amber-600" />
              <p className="text-2xl font-semibold text-slate-800">{stats.successfulReferrals}</p>
              <p className="text-sm text-slate-600">Successful</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <IndianRupee className="h-8 w-8 mx-auto mb-2 text-emerald-600" />
              <p className="text-2xl font-semibold text-slate-800">₹{stats.totalEarnings}</p>
              <p className="text-sm text-slate-600">Total Earned</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Gift className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-semibold text-slate-800">₹{stats.pendingEarnings}</p>
              <p className="text-sm text-slate-600">Pending</p>
            </CardContent>
          </Card>
        </div>

        {/* Referral History */}
        <Card>
          <CardHeader>
            <CardTitle>Referral History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {referralHistory.map((referral, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-slate-800">{referral.name}</p>
                    <p className="text-sm text-slate-500">{referral.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-800">₹{referral.amount}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        referral.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {referral.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Terms */}
        <div className="p-4 bg-slate-100 rounded-lg">
          <p className="text-xs text-slate-600">
            <strong>Terms & Conditions:</strong> Referral bonus is credited after the referred user completes
            their first pickup. Maximum 10 referrals per month. Bonus cannot be withdrawn and can only be used
            for future pickups.
          </p>
        </div>
      </div>
    </div>
  );
}
