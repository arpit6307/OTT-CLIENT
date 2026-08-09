import { Link, useLocation } from "react-router-dom";
import { Home, ShoppingBag, ShoppingCart, Search, User } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useSearch } from "@/contexts/SearchContext";

export default function MobileNav() {
  const location = useLocation();
  const { itemCount } = useCart();
  const { setIsOpen } = useSearch();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-dark border-t border-white/10 px-4 py-2 flex items-center justify-around backdrop-blur-xl bg-background/90 shadow-2xl">
      <Link
        to="/"
        className={`flex flex-col items-center gap-1 text-xs font-semibold transition ${
          isActive("/") ? "text-primary" : "text-muted-foreground hover:text-white"
        }`}
      >
        <Home className="w-5 h-5" />
        <span>Home</span>
      </Link>

      <Link
        to="/shop"
        className={`flex flex-col items-center gap-1 text-xs font-semibold transition ${
          isActive("/shop") ? "text-primary" : "text-muted-foreground hover:text-white"
        }`}
      >
        <ShoppingBag className="w-5 h-5" />
        <span>Shop</span>
      </Link>

      <button
        onClick={() => setIsOpen(true)}
        className="flex flex-col items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-white transition"
      >
        <Search className="w-5 h-5" />
        <span>Search</span>
      </button>

      <Link
        to="/cart"
        className={`relative flex flex-col items-center gap-1 text-xs font-semibold transition ${
          isActive("/cart") ? "text-primary" : "text-muted-foreground hover:text-white"
        }`}
      >
        <div className="relative">
          <ShoppingCart className="w-5 h-5" />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
              {itemCount}
            </span>
          )}
        </div>
        <span>Cart</span>
      </Link>

      <Link
        to="/auth"
        className={`flex flex-col items-center gap-1 text-xs font-semibold transition ${
          isActive("/auth") || isActive("/admin") ? "text-primary" : "text-muted-foreground hover:text-white"
        }`}
      >
        <User className="w-5 h-5" />
        <span>Account</span>
      </Link>
    </div>
  );
}
