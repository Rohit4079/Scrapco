// import React from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import {
  ArrowLeft,
  MapPin,
  Plus,
  Truck,
  Clock,
  User,
  Bell,
  Bike,
} from "lucide-react";
import { mockNearbyFeriwalas, mockPickupRequests } from "../../data/mockData";

export function CustomerHome({ onNavigate, onBack }) {
  const recentPickups = mockPickupRequests.slice(0, 2);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="text-white hover:bg-indigo-700"
            >
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <div>
              <h1>Hi, Rajesh!</h1>
              <p className="text-indigo-100 text-sm">Ready for a pickup?</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-indigo-700"
            >
              <Bell className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate("profile")}
              className="text-white hover:bg-indigo-700"
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-[16px] space-y-6">
        {/* Main Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => onNavigate("request")}
            className="h-20 w-60 bg-indigo-600 hover:bg-indigo-700 flex-col gap-2 shadow-lg"
          >
            <Plus className="h-8 w-8" />
            <span className="text-lg">Request Pickup</span>
          </Button>
          <Button
            onClick={() => onNavigate("track")}
            className="h-20 bg-teal-600 hover:bg-teal-700 flex-col gap-2 shadow-lg px-[12px] py-[8px] text-left"
          >
            <Truck className="h-8 w-8" />
            <span className="text-lg">Track Pickup</span>
          </Button>
        </div>

        {/* Nearby Feriwalas Map */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Nearby Feriwalas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 rounded-lg relative overflow-hidden border-0">
              {/* Google Maps Embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1855954224326!2d77.2090212!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2daa9eb4d0b%3A0x717971125923e5d!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />

              {/* Your location marker */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="bg-indigo-600 p-3 rounded-full shadow-lg animate-pulse">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs text-center mt-1 bg-white/90 px-2 py-1 rounded font-medium">
                  You
                </p>
              </div>

              {/* Feriwala markers */}
              {mockNearbyFeriwalas.slice(0, 4).map((feriwala, index) => {
                const positions = [
                  { top: "20%", left: "25%" },
                  { top: "70%", left: "65%" },
                  { top: "35%", left: "75%" },
                  { top: "60%", left: "30%" },
                ];
                const vehicles = [Truck, Bike, Truck, Bike];
                const VehicleIcon = vehicles[index];

                return (
                  <div
                    key={feriwala.id}
                    className="absolute z-10 cursor-pointer transform hover:scale-110 transition-transform"
                    style={positions[index]}
                  >
                    <div className="bg-teal-600 p-2 rounded-full shadow-lg">
                      <VehicleIcon className="h-5 w-5 text-white" />
                    </div>
                    <div className="text-xs text-center mt-1 bg-white/95 px-2 py-0.5 rounded font-medium text-slate-700">
                      {feriwala.distance}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-600">
              <MapPin className="h-4 w-4" />
              <span>{mockNearbyFeriwalas.length} feriwalas available nearby</span>
            </div>
          </CardContent>
        </Card>

        {/* Recent Pickups */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Pickups
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentPickups.map((pickup) => (
                <div
                  key={pickup.id}
                  className="p-3 bg-slate-50 rounded-lg border border-slate-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-slate-800">
                      {pickup.scrapType} - {pickup.quantity}kg
                    </p>
                    <Badge
                      className={
                        pickup.status === "completed"
                          ? "bg-emerald-600"
                          : "bg-amber-100 text-amber-700"
                      }
                    >
                      {pickup.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-slate-600">₹{pickup.totalPrice}</p>
                    {pickup.feriwaladName && (
                      <p className="text-sm text-slate-700">
                        By: {pickup.feriwaladName}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 border-slate-300 hover:bg-slate-100"
              onClick={() => onNavigate("payment")}
            >
              View All Pickups
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
