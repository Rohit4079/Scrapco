import { useEffect } from 'react';
import { Recycle, Leaf } from 'lucide-react';

export function SplashScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000); // 2 seconds

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-sky-400 flex items-center justify-center">
      <div className="text-center space-y-8 animate-pulse">
        {/* Main Logo */}
        <div className="mx-auto w-40 h-40 bg-white rounded-3xl flex items-center justify-center shadow-2xl">
          <div className="text-center">
            <div className="relative">
              <Recycle className="h-16 w-16 text-green-500 mx-auto mb-2" />
              <Leaf className="h-6 w-6 text-sky-400 absolute -top-1 -right-1" />
            </div>
            <div className="font-bold text-2xl leading-tight">
              <div className="text-green-500">SCRAP</div>
              <div className="text-sky-400 text-lg">CO</div>
            </div>
          </div>
        </div>
        
        {/* Brand Name */}
        <div className="space-y-2">
          <h1 className="text-5xl font-bold text-white tracking-wide">
            ScrapCo
          </h1>
          <p className="text-white/90 text-xl font-medium">
            Smart Scrap Management
          </p>
          <p className="text-white/70 text-sm">
            Turning waste into wealth, sustainably
          </p>
        </div>

        {/* Loading indicator */}
        <div className="w-12 h-1 bg-white/30 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-white rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
