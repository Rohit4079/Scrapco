import React, { useState } from 'react';
import { CustomerLogin } from './CustomerLogin';
import { CustomerHome } from './CustomerHome';
import { RequestPickup } from './RequestPickup';
import { TrackFeriwala } from './TrackFeriwala';
import { PaymentStatus } from './PaymentStatus';
import { CustomerProfile } from './CustomerProfile';
import { PriceTrends } from './PriceTrends';
import { ScrapRates } from './ScrapRates';
import { Settings } from './Settings';
import { EditProfile } from './EditProfile';
import { ReferEarn } from './ReferEarn';
import { LoyaltyProgram } from './LoyaltyProgram';
import { Chatbot } from './Chatbot';
import { Support } from './Support';
import { BottomNavigation } from './BottomNavigation';

export function CustomerApp({ onBack }) {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('home');
  };

  const navigateToScreen = (screen) => {
    setCurrentScreen(screen);
  };

  if (!isLoggedIn && currentScreen === 'login') {
    return <CustomerLogin onLogin={handleLogin} onBack={onBack} />;
  }

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <CustomerHome onNavigate={navigateToScreen} onBack={onBack} />;
      case 'request':
        return <RequestPickup onNavigate={navigateToScreen} onBack={() => setCurrentScreen('home')} />;
      case 'track':
        return <TrackFeriwala onNavigate={navigateToScreen} onBack={() => setCurrentScreen('home')} />;
      case 'payment':
        return <PaymentStatus onNavigate={navigateToScreen} onBack={() => setCurrentScreen('home')} />;
      case 'profile':
        return <CustomerProfile onNavigate={navigateToScreen} onBack={() => setCurrentScreen('home')} />;
      case 'priceTrends':
        return <PriceTrends onNavigate={navigateToScreen} onBack={() => setCurrentScreen('home')} />;
      case 'scrapRates':
        return <ScrapRates onNavigate={navigateToScreen} onBack={() => setCurrentScreen('home')} />;
      case 'settings':
        return <Settings onNavigate={navigateToScreen} onBack={() => setCurrentScreen('profile')} />;
      case 'editProfile':
        return <EditProfile onNavigate={navigateToScreen} onBack={() => setCurrentScreen('profile')} />;
      case 'referEarn':
        return <ReferEarn onNavigate={navigateToScreen} onBack={() => setCurrentScreen('profile')} />;
      case 'loyalty':
        return <LoyaltyProgram onNavigate={navigateToScreen} onBack={() => setCurrentScreen('profile')} />;
      case 'chatbot':
        return <Chatbot onNavigate={navigateToScreen} onBack={() => setCurrentScreen('profile')} />;
      case 'support':
        return <Support onNavigate={navigateToScreen} onBack={() => setCurrentScreen('profile')} />;
      default:
        return <CustomerHome onNavigate={navigateToScreen} onBack={onBack} />;
    }
  };

  return (
    <div className="relative">
      {renderCurrentScreen()}
      {!['login', 'chatbot'].includes(currentScreen) && (
        <BottomNavigation currentScreen={currentScreen} onNavigate={navigateToScreen} />
      )}
    </div>
  );
}
