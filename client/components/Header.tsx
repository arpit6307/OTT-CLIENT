import { Link } from "react-router-dom";
import { ShoppingCart, Search, MessageSquare, Shield } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useSearch } from "@/contexts/SearchContext";

const WHATSAPP_NUMBER = "919156357156";

export default function Header() {
  const { itemCount } = useCart();
  const { setIsOpen } = useSearch();

  return (
    <header className="glass sticky top-0 z-40 border-b border-white/10 backdrop-blur-xl bg-background/80">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-xl sm:text-2xl font-bold group">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-primary via-accent to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                OTT<span className="text-primary">24x7</span>
              </span>
            </div>
          </Link>

          {/* Right items */}
          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs sm:text-sm font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3.5 py-2 rounded-lg hover:bg-emerald-500 hover:text-white transition shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden xs:inline">WhatsApp</span>
            </a>
            
            <Link to="/auth" className="hidden sm:block text-xs sm:text-sm font-bold text-slate-300 hover:text-primary transition">
              LOGIN
            </Link>
            
            <Link to="/admin-login" className="text-xs sm:text-sm font-bold text-accent hover:text-accent/80 transition bg-accent/10 px-2.5 py-1.5 rounded-md border border-accent/20">
              ADMIN
            </Link>

            <button
              onClick={() => setIsOpen(true)}
              className="p-2 hover:bg-white/10 rounded-lg transition text-slate-300 hover:text-white"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/cart"
              className="relative p-2 hover:bg-white/10 rounded-lg transition text-slate-300 hover:text-white"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-extrabold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
