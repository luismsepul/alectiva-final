import { useState } from "react";
import { Header } from "./components/Header";
import { LoginSection } from "./components/LoginSection";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { CategoryPage } from "./components/CategoryPage";
import { ProfilePage } from "./components/ProfilePage";
import { IAAssistant } from "./components/IAAssistant";
import { AdminDashboard } from "./components/AdminDashboard";
import { CartProvider } from "./contexts/CartContext";
import type { LoginResponse } from "./api/auth";

export type Category = "home" | "sala" | "comedores" | "dormitorios" | "estudio" | "decoracion" | "descuentos";
export type View = "home" | "profile" | "ia" | "admin" | Category;

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<LoginResponse["user"] | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<View>("home");
  const isAdmin = (user?.role === "ADMIN");

  const handleLogin = (auth: LoginResponse) => {
    setIsLoggedIn(true);
    setUser(auth.user ?? null);
    setToken(auth.token ?? null);
    setCurrentView((auth.user?.role === "ADMIN") ? "admin" : "home");
  };

  const renderView = () => {
    if (currentView === "profile") {
      return <ProfilePage />;
    }
    if (currentView === "ia") {
      return <IAAssistant />;
    }
    if (currentView === "admin") {
      return <AdminDashboard isAdmin={isAdmin} />;
    }
    if (currentView === "home") {
      return <HomePage onCategoryChange={(cat) => setCurrentView(cat)} />;
    }
    return <CategoryPage category={currentView as Category} />;
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header 
          isLoggedIn={isLoggedIn} 
          isAdmin={isAdmin}
          currentView={currentView}
          onViewChange={setCurrentView}
        />
        <main className="flex-1 bg-gray-50">
          {!isLoggedIn ? (
            <LoginSection onLogin={handleLogin} />
          ) : (
            renderView()
          )}
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}