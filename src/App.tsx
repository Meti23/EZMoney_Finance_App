import * as React from "react";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { LoginScreen } from "./components/LoginScreen";
import { HomeScreen } from "./components/HomeScreen";
import { TransactionsScreen } from "./components/TransactionsScreen";
import { BudgetsScreen } from "./components/BudgetsScreen";
import { GoalsScreen } from "./components/GoalsScreen";
import { InsightsScreen } from "./components/InsightsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { BottomNavigation } from "./components/BottomNavigation";
import { DarkModeProvider } from "./components/DarkModeContext";

type AppState = "onboarding" | "login" | "app";
type AppTab = "home" | "budgets" | "goals" | "insights" | "profile" | "transactions";

export default function App() {
  const [appState, setAppState] = React.useState<AppState>("onboarding");
  const [activeTab, setActiveTab] = React.useState<AppTab>("home");

  const handleOnboardingComplete = () => {
    setAppState("login");
  };

  const handleLogin = () => {
    setAppState("app");
  };

  const handleNavigate = (screen: string) => {
    setActiveTab(screen as AppTab);
  };

  return (
    <DarkModeProvider>
      {/* Onboarding flow */}
      {appState === "onboarding" && (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      )}

      {/* Login screen */}
      {appState === "login" && (
        <LoginScreen onLogin={handleLogin} />
      )}

      {/* Main app */}
      {appState === "app" && (
        <div className="min-h-screen bg-background">
          {/* Screen Content */}
          <div className="transition-opacity duration-300">
            {activeTab === "home" && <HomeScreen onNavigate={handleNavigate} />}
            {activeTab === "budgets" && <BudgetsScreen />}
            {activeTab === "goals" && <GoalsScreen />}
            {activeTab === "insights" && <InsightsScreen />}
            {activeTab === "profile" && <ProfileScreen />}
            {activeTab === "transactions" && <TransactionsScreen />}
          </div>

          {/* Bottom Navigation */}
          <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      )}
    </DarkModeProvider>
  );
}
