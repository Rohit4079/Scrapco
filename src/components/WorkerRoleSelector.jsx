import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Truck, Building2, Warehouse, Recycle, ArrowLeft, Leaf } from 'lucide-react';

export function WorkerRoleSelector({ onRoleSelect, onBack }) {
  const workerRoles = [
    {
      id: 'feriwala',
      title: 'Feriwala',
      description: 'Collect and deliver scrap',
      icon: Truck,
      color: 'bg-green-500 hover:bg-green-600',
      textColor: 'text-green-600'
    },
    {
      id: 'kabadiwala',
      title: 'Kabadiwala',
      description: 'Receive items from Feriwala',
      icon: Warehouse,
      color: 'bg-emerald-600 hover:bg-emerald-700',
      textColor: 'text-emerald-600'
    },
    {
      id: 'godam',
      title: 'Godam / Mill',
      description: 'Manage warehouse operations',
      icon: Building2,
      color: 'bg-sky-500 hover:bg-sky-600',
      textColor: 'text-sky-600'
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
            <p className="text-gray-700 font-medium">Work with Us</p>
          </div>
          <p className="text-muted-foreground">Select your role to continue</p>
        </div>

        {/* Back Button */}
        <Button
          variant="outline"
          className="w-full border-green-200 hover:bg-green-50"
          onClick={onBack}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Options
        </Button>
        
        <div className="grid gap-4">
          {workerRoles.map((role) => (
            <Card key={role.id} className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-green-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${role.color}`}>
                    <role.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className={role.textColor}>{role.title}</CardTitle>
                    <CardDescription>{role.description}</CardDescription>
                  </div>
                </div>
                <Button 
                  className={`w-full mt-4 ${role.color} text-white`}
                  onClick={() => onRoleSelect(role.id)}
                >
                  Enter as {role.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
