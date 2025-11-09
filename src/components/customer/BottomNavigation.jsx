import { Home, TrendingUp, CreditCard, User } from "lucide-react";

export function BottomNavigation({ currentScreen, onNavigate }) {
  const navItems = [
    {
      id: "home",
      label: "Home",
      icon: Home,
    },
    {
      id: "scrapRates",
      label: "Scrap Rates",
      icon: TrendingUp,
    },
    {
      id: "payment",
      label: "Payment",
      icon: CreditCard,
    },
    {
      id: "profile",
      label: "Profile",
      icon: User,
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#98FF98]/30 px-4 py-2 shadow-lg">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 transform ${
                isActive
                  ? "text-emerald-600 bg-gradient-to-br from-[#98FF98]/20 to-emerald-50 scale-105"
                  : "text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 hover:scale-105"
              }`}
            >
              <Icon
                className={`h-5 w-5 mb-1 transition-transform ${
                  isActive ? "scale-110" : ""
                }`}
              />
              <span
                className={`text-xs transition-all ${
                  isActive ? "font-medium" : ""
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
