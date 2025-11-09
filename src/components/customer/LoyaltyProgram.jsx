import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Award, Star, Gift, TrendingUp, Crown, Zap } from 'lucide-react';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';

export function LoyaltyProgram({ onNavigate, onBack }) {
  const currentLevel = {
    name: 'Silver',
    level: 2,
    icon: Star,
    color: 'slate',
    points: 1250,
    nextLevelPoints: 2000,
    benefits: [
      '5% extra on all scrap',
      'Priority pickup scheduling',
      'Free pickup for orders above ₹200',
    ],
  };

  const levels = [
    {
      name: 'Bronze',
      level: 1,
      icon: Award,
      color: 'amber-700',
      minPoints: 0,
      benefits: ['Standard rates', 'Regular pickup'],
    },
    {
      name: 'Silver',
      level: 2,
      icon: Star,
      color: 'slate-400',
      minPoints: 500,
      benefits: ['5% extra', 'Priority pickup', 'Free pickup ₹200+'],
    },
    {
      name: 'Gold',
      level: 3,
      icon: Crown,
      color: 'yellow-500',
      minPoints: 2000,
      benefits: ['10% extra', 'Same-day pickup', 'Free pickup ₹100+', 'Dedicated support'],
    },
    {
      name: 'Platinum',
      level: 4,
      icon: Zap,
      color: 'purple-500',
      minPoints: 5000,
      benefits: ['15% extra', 'Express pickup', 'Always free pickup', '24/7 support', 'Monthly bonus'],
    },
  ];

  const recentActivity = [
    { type: 'earned', points: 150, description: 'Pickup completed', date: '2024-01-20' },
    { type: 'earned', points: 200, description: 'Referral bonus', date: '2024-01-18' },
    { type: 'redeemed', points: -100, description: 'Gift voucher', date: '2024-01-15' },
    { type: 'earned', points: 180, description: 'Pickup completed', date: '2024-01-12' },
  ];

  const rewards = [
    { name: '₹50 Voucher', points: 500, icon: Gift },
    { name: '₹100 Voucher', points: 1000, icon: Gift },
    { name: 'Free Pickup (5x)', points: 300, icon: TrendingUp },
    { name: 'Premium Support', points: 800, icon: Award },
  ];

  const progressPercentage = (currentLevel.points / currentLevel.nextLevelPoints) * 100;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-indigo-700">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div>
            <h1>Loyalty Program</h1>
            <p className="text-indigo-100 text-sm">Earn points, unlock rewards</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Current Level Card */}
        <Card className="bg-gradient-to-br from-slate-700 to-slate-900 text-white border-0">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-3 rounded-full">
                  <Star className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-2xl">{currentLevel.name}</h2>
                  <p className="text-slate-300">Level {currentLevel.level}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl">{currentLevel.points}</p>
                <p className="text-sm text-slate-300">Points</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Progress to Gold</span>
                <span>{currentLevel.points} / {currentLevel.nextLevelPoints}</span>
              </div>
              <Progress value={progressPercentage} className="h-2 bg-slate-700" />
              <p className="text-sm text-slate-300">
                {currentLevel.nextLevelPoints - currentLevel.points} points to next level
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="text-sm font-medium mb-2">Current Benefits:</p>
              <div className="space-y-1">
                {currentLevel.benefits.map((benefit, index) => (
                  <p key={index} className="text-sm text-slate-200">✓ {benefit}</p>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* All Levels */}
        <Card>
          <CardHeader>
            <CardTitle>All Levels</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {levels.map((level) => {
              const LevelIcon = level.icon;
              const isCurrentLevel = level.level === currentLevel.level;
              const isUnlocked = currentLevel.points >= level.minPoints;

              return (
                <div
                  key={level.level}
                  className={`p-4 rounded-lg border-2 ${
                    isCurrentLevel
                      ? 'border-indigo-500 bg-indigo-50'
                      : isUnlocked
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full bg-${level.color}/20`}>
                      <LevelIcon className={`h-6 w-6 text-${level.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-slate-800">{level.name}</h3>
                        {isCurrentLevel && (
                          <Badge className="bg-indigo-600">Current</Badge>
                        )}
                        {isUnlocked && !isCurrentLevel && (
                          <Badge variant="outline" className="border-emerald-600 text-emerald-700">
                            Unlocked
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 mb-2">
                        {level.minPoints} points required
                      </p>
                      <div className="space-y-0.5">
                        {level.benefits.map((benefit, index) => (
                          <p key={index} className="text-sm text-slate-700">
                            • {benefit}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Redeem Rewards */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gift className="h-5 w-5" />
              Redeem Rewards
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {rewards.map((reward, index) => {
                const RewardIcon = reward.icon;
                const canRedeem = currentLevel.points >= reward.points;

                return (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border text-center ${
                      canRedeem
                        ? 'border-indigo-300 bg-indigo-50'
                        : 'border-slate-200 bg-slate-50 opacity-60'
                    }`}
                  >
                    <RewardIcon className={`h-8 w-8 mx-auto mb-2 ${
                      canRedeem ? 'text-indigo-600' : 'text-slate-400'
                    }`} />
                    <p className="text-sm font-medium mb-1">{reward.name}</p>
                    <p className="text-xs text-slate-600 mb-2">{reward.points} points</p>
                    <Button
                      size="sm"
                      disabled={!canRedeem}
                      className={canRedeem ? 'bg-indigo-600 hover:bg-indigo-700' : ''}
                    >
                      Redeem
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Points History */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-slate-800">{activity.description}</p>
                    <p className="text-sm text-slate-500">{activity.date}</p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-semibold ${
                        activity.type === 'earned' ? 'text-emerald-600' : 'text-red-600'
                      }`}
                    >
                      {activity.type === 'earned' ? '+' : ''}{activity.points}
                    </p>
                    <p className="text-xs text-slate-500">points</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* How to Earn Points */}
        <Card>
          <CardHeader>
            <CardTitle>How to Earn Points</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
              <span className="text-sm">Complete a pickup</span>
              <span className="font-medium text-indigo-600">10 pts/₹100</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
              <span className="text-sm">Refer a friend</span>
              <span className="font-medium text-indigo-600">200 pts</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
              <span className="text-sm">Weekly streak (5 pickups)</span>
              <span className="font-medium text-indigo-600">100 pts</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
              <span className="text-sm">Leave a review</span>
              <span className="font-medium text-indigo-600">50 pts</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
