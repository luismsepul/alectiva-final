import { useEffect, useState } from "react";
import { Search, User, ShoppingCart, Menu, Bot, Shield } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { CartDrawer } from "./CartDrawer";
import { useCart } from "../contexts/CartContext";
import { products } from "../data/products";
import type { View } from "../App";

interface HeaderProps {
  isLoggedIn?: boolean;
  isAdmin?: boolean;
  currentView?: View;
  onViewChange?: (view: View) => void;
}

export function Header({ isLoggedIn, isAdmin, currentView, onViewChange }: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { totalItems, addToCart } = useCart();

  useEffect(() => {
    const openCheckoutListener = () => {
      setIsCartOpen(true);
    };
    window.addEventListener("open-checkout-form", openCheckoutListener);
    // Deep link: parse URL params for checkout and product
    const params = new URLSearchParams(window.location.search);
    const checkoutParam = params.get("checkout");
    const comprarParam = params.get("comprar");
    const prefill = {
      name: params.get("name") || undefined,
      email: params.get("email") || undefined,
      phone: params.get("phone") || undefined,
      city: params.get("city") || undefined,
      address: params.get("address") || undefined,
      notes: params.get("notes") || undefined,
    };
    if (prefill.name || prefill.email || prefill.phone || prefill.city || prefill.address || prefill.notes) {
      (window as any).__checkoutPrefill = prefill;
    }
    if (comprarParam) {
      const match = products.find(p => p.id === comprarParam)
        || products.find(p => p.reference === comprarParam)
        || products.find(p => p.name.toLowerCase().includes(comprarParam.toLowerCase()));
      if (match) {
        addToCart(match, 1);
      }
      setIsCartOpen(true);
      (window as any).__checkoutRequested = true;
      window.dispatchEvent(new CustomEvent("open-checkout-form"));
    } else if (checkoutParam) {
      setIsCartOpen(true);
      (window as any).__checkoutRequested = true;
      window.dispatchEvent(new CustomEvent("open-checkout-form"));
    }
    return () => {
      window.removeEventListener("open-checkout-form", openCheckoutListener);
    };
  }, []);

  const navItems: { label: string; value: View }[] = [
    { label: "MUEBLES DE SALA", value: "sala" },
    { label: "COMEDORES", value: "comedores" },
    { label: "DORMITORIOS", value: "dormitorios" },
    { label: "ESTUDIO", value: "estudio" },
    { label: "DECORACIÓN", value: "decoracion" },
    { label: "DESCUENTOS", value: "descuentos" }
  ];

  return (
    <header>
      {/* Top bar */}
      <div className="bg-cyan-600 text-white text-center py-1.5 text-sm">
        ¡Bienvenidos a Only Home!
      </div>

      {/* Main header */}
      <div className="bg-[#003366] text-white">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => onViewChange?.("home")}
              className="text-xl tracking-widest hover:opacity-80 transition-opacity"
            >
              ONLY HOME
            </button>
          </div>

          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
            <Input 
              placeholder="¿Qué estás buscando?"
              className="pl-10 bg-white text-black border-0"
            />
          </div>

          <div className="flex items-center gap-4">
            {isLoggedIn && (
              <>
                {isAdmin && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-white hover:bg-white/10"
                    onClick={() => onViewChange?.("admin")}
                  >
                    <Shield className="size-5" />
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-white hover:bg-white/10"
                  onClick={() => onViewChange?.("ia")}
                >
                  <Bot className="size-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-white hover:bg-white/10"
                  onClick={() => onViewChange?.("profile")}
                >
                  <User className="size-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-white hover:bg-white/10 relative"
                  onClick={() => setIsCartOpen(true)}
                >
                  <ShoppingCart className="size-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-cyan-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Button>
              </>
            )}
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <Menu className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4">
          <ul className="flex items-center justify-center gap-8 py-3 text-sm">
            {navItems.map((item) => (
              <li key={item.value}>
                <button
                  onClick={() => onViewChange?.(item.value)}
                  className={`transition-colors ${
                    currentView === item.value
                      ? "text-cyan-600"
                      : "text-gray-700 hover:text-cyan-600"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  );
}