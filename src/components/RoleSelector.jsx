import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardTitle } from './ui/card';
import { User, Briefcase, Recycle, Leaf } from 'lucide-react';

export function RoleSelector({ onCustomerSelect, onWorkWithUsSelect }) {
  const options = [
    {
      id: 'customer',
      title: 'Customer',
      description: 'Book pickup services',
      icon: User,
      color: 'bg-green-500 hover:bg-green-600',
      textColor: 'text-green-600',
      onClick: onCustomerSelect
    },
    {
      id: 'work-with-us',
      title: 'Work with Us',
      description: 'Join as Feriwala, Kabadiwala, or Godam',
      icon: Briefcase,
      color: 'bg-sky-400 hover:bg-sky-500',
      textColor: 'text-sky-600',
      onClick: onWorkWithUsSelect
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-sky-50 to-emerald-50 p-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Brand Header */}
        <div className="text-center space-y-4">
          <div className="mx-auto w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg">
            <div className="text-center">
              <div className="relative">
                <Recycle className="h-8 w-8 text-green-500 mx-auto mb-1" />
                <Leaf className="h-4 w-4 text-sky-400 absolute -top-1 -right-1" />
              </div>
              <div className="font-bold text-sm leading-tight">
                <div className="text-green-500">SCRAP</div>
                <div className="text-sky-400 text-xs">CO</div>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-sky-600 bg-clip-text text-transparent">
              ScrapCo
            </h1>
            <p className="text-gray-700 font-medium">Smart Scrap Management</p>
          </div>
          <p className="text-muted-foreground">Select your role to continue</p>
        </div>
        
        <div className="grid gap-4">
          {options.map((option) => (
            <Card key={option.id} className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-green-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${option.color}`}>
                    <option.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className={option.textColor}>{option.title}</CardTitle>
                    <CardDescription>{option.description}</CardDescription>
                  </div>
                </div>
                <Button 
                  className={`w-full mt-4 ${option.color} text-white`}
                  onClick={option.onClick}
                >
                  {option.id === 'customer' ? 'Continue as Customer' : 'Explore Roles'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
