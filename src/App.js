import { useState } from "react";
import { AuthProvider } from "./hooks/useSimpleAuth";
import { SplashScreen } from "./components/SplashScreen";
import { RoleSelector } from "./components/RoleSelector";
import { WorkerRoleSelector } from "./components/WorkerRoleSelector";
import { CustomerApp } from "./components/customer/CustomerApp";
// import { FeriwalaApp } from "./components/feriwala/FeriwalaApp";
// import { KabadiwalaApp } from "./components/kabadiwala/KabadiwalaApp";
// import { GodamApp } from "./components/godam/GodamApp";

function AppContent() {
  const [viewState, setViewState] = useState("splash");
  const [currentRole, setCurrentRole] = useState(null);

  const handleSplashComplete = () => {
    setViewState("initial-selector");
  };

  const handleCustomerSelect = () => {
    setCurrentRole("customer");
    setViewState("app");
  };

  const handleWorkWithUsSelect = () => {
    setViewState("worker-selector");
  };

  const handleWorkerRoleSelect = (role) => {
    setCurrentRole(role);
    setViewState("app");
  };

  const handleBackToInitialSelector = () => {
    setViewState("initial-selector");
  };

  const handleBackToRoleSelector = () => {
    setCurrentRole(null);
    setViewState("initial-selector");
  };

  // Show splash screen first
  if (viewState === "splash") {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Show initial selector (Customer / Work with Us)
  if (viewState === "initial-selector") {
    return (
      <RoleSelector
        onCustomerSelect={handleCustomerSelect}
        onWorkWithUsSelect={handleWorkWithUsSelect}
      />
    );
  }

  // Show worker role selector (Feriwala / Kabadiwala / Godam)
  if (viewState === "worker-selector") {
    return (
      <WorkerRoleSelector
        onRoleSelect={handleWorkerRoleSelect}
        onBack={handleBackToInitialSelector}
      />
    );
  }

  // Render appropriate app based on selected role
  if (viewState === "app" && currentRole) {
    switch (currentRole) {
      case "customer":
        return <CustomerApp onBack={handleBackToRoleSelector} />;
      // case "feriwala":
      //   return <FeriwalaApp onBack={handleBackToRoleSelector} />;
      // case "kabadiwala":
      //   return <KabadiwalaApp onBack={handleBackToRoleSelector} />;
      // case "godam":
      //   return <GodamApp onBack={handleBackToRoleSelector} />;
      default:
        return null;
    }
  }

  // Fallback
  return (
    <RoleSelector
      onCustomerSelect={handleCustomerSelect}
      onWorkWithUsSelect={handleWorkWithUsSelect}
    />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
