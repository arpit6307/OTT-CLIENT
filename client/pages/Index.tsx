import { Link } from "react-router-dom";
import { 
  ChevronDown, MessageSquare, Lock, CheckCircle2, ShieldCheck, 
  RefreshCw, Grid, List, Zap, Flame, Sparkles, HelpCircle, 
  ShoppingBag, Tv, Crown, Briefcase, Monitor, Star, ArrowRight 
} from "lucide-react";
import Layout from "@/components/Layout";
import { getStoredProducts, categories, brands } from "@/lib/products";
import { useCart } from "@/contexts/CartContext";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "919156357156";

export default function Index() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const { addItem } = useCart();

  const allProducts = useMemo(() => getStoredProducts(), []);

  const filteredProducts = selectedCategory === "all" 
    ? allProducts 
    : allProducts.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const getCategoryIcon = (key?: string) => {
    switch (key) {
      case "Tv": return <Tv className="w-4 h-4" />;
      case "Crown": return <Crown className="w-4 h-4" />;
      case "Briefcase": return <Briefcase className="w-4 h-4" />;
      case "Monitor": return <Monitor className="w-4 h-4" />;
      case "Sparkles": return <Sparkles className="w-4 h-4" />;
      default: return <ShoppingBag className="w-4 h-4" />;
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[500px] sm:min-h-[600px] bg-gradient-to-br from-background via-background to-primary/10 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-10 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute -bottom-8 left-10 w-72 h-72 sm:w-96 sm:h-96 bg-accent rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-12 sm:py-20 text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/40 text-xs sm:text-sm font-semibold text-slate-200 shadow-sm">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>INSTANT DIGITAL DELIVERY &bull; 100% GENUINE</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-4 sm:mb-6 leading-tight tracking-tight">
            <span className="text-white">Premium Digital</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-pink-500 bg-clip-text text-transparent">
              Subscriptions &amp; Licenses
            </span>
          </h1>
          
          <p className="text-sm sm:text-lg md:text-xl text-slate-300 mb-2 max-w-2xl mx-auto font-medium">
            OTT Plans &bull; MS Office &bull; Windows Keys &bull; Adobe &bull; AI Tools &bull; Antivirus
          </p>
          
          <p className="text-xs sm:text-base text-muted-foreground mb-8 max-w-xl mx-auto">
            At India&apos;s guaranteed lowest prices, delivered instantly to your inbox.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto sm:max-w-none">
            <Link
              to="/shop"
              className="px-6 py-3.5 sm:px-8 sm:py-4 bg-gradient-to-r from-primary via-accent to-pink-500 text-white font-extrabold rounded-xl hover:opacity-90 transition transform hover:scale-[1.02] shadow-xl flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              BROWSE ALL PRODUCTS
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 sm:px-8 sm:py-4 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-extrabold rounded-xl hover:bg-emerald-500 hover:text-white transition flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-5 h-5" />
              WHATSAPP US
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 py-10 sm:py-16">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 mb-3 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5" />
            <span>HOT DEALS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-2 sm:mb-3">
            Our Bestselling <span className="text-primary">Subscriptions</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
            Handpicked popular digital accounts &ndash; all verified, all instantly delivered.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-6 sm:mb-8 flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "px-3.5 py-2 rounded-xl font-bold transition text-xs sm:text-sm flex items-center gap-2 border",
                selectedCategory === cat.id
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                  : "bg-card text-muted-foreground border-border hover:bg-muted/80 hover:text-white"
              )}
            >
              {getCategoryIcon(cat.iconKey)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-end gap-2 mb-4 sm:mb-6">
          <button
            onClick={() => setViewMode("grid")}
            className={cn(
              "p-2 rounded-lg transition border",
              viewMode === "grid" ? "bg-primary text-white border-primary" : "bg-card border-border text-muted-foreground"
            )}
            aria-label="Grid view"
          >
            <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={cn(
              "p-2 rounded-lg transition border",
              viewMode === "list" ? "bg-primary text-white border-primary" : "bg-card border-border text-muted-foreground"
            )}
            aria-label="List view"
          >
            <List className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Products Grid */}
        <div className={cn(
          viewMode === "grid"
            ? "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6"
            : "space-y-3 sm:space-y-4"
        )}>
          {filteredProducts.slice(0, 8).map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className={cn(
                "group relative glass-card overflow-hidden hover:bg-white/10 transition border border-white/10 flex flex-col justify-between",
                viewMode === "list" && "flex-row gap-4 p-3 sm:p-4"
              )}
            >
              {/* Discount Badge */}
              <div className="absolute top-2.5 left-2.5 z-10">
                <div className="bg-gradient-to-r from-primary to-accent text-white text-[10px] sm:text-xs font-black px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md shadow-md">
                  -{product.discount}%
                </div>
              </div>

              {/* Image */}
              <div className={cn(
                "relative bg-muted overflow-hidden aspect-video sm:aspect-square",
                viewMode === "list" && "w-28 h-28 sm:w-36 sm:h-36 flex-shrink-0 rounded-xl aspect-square"
              )}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className={cn(
                "p-3 sm:p-4 flex flex-col flex-1 justify-between",
                viewMode === "list" && "p-0"
              )}>
                <div>
                  <div className="mb-1">
                    <span className="text-[10px] sm:text-xs font-bold text-muted-foreground uppercase tracking-wider">
                      {product.category}
                    </span>
                  </div>

                  <h3 className={cn(
                    "font-bold text-white mb-2 line-clamp-2 text-xs sm:text-sm group-hover:text-primary transition",
                    viewMode === "list" && "line-clamp-none text-base"
                  )}>
                    {product.name}
                  </h3>

                  {product.rating && (
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-[11px] sm:text-xs font-semibold text-slate-300">
                        {product.rating} <span className="text-muted-foreground">({product.reviews})</span>
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-base sm:text-xl font-black text-primary">₹{product.price}</span>
                    <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      if (product.inStock) {
                        addItem(product, 1);
                      }
                    }}
                    className={cn(
                      "w-full py-2 sm:py-2.5 font-extrabold rounded-lg text-xs transition flex items-center justify-center gap-1.5",
                      product.inStock
                        ? "bg-primary text-white hover:bg-primary/90 shadow-md"
                        : "bg-muted text-muted-foreground cursor-not-allowed"
                    )}
                    disabled={!product.inStock}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>BUY NOW</span>
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10 sm:mt-12">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-primary text-primary font-bold rounded-xl hover:bg-primary/10 transition text-sm sm:text-base shadow-md"
          >
            <span>View All Products Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Brands Section */}
      <section className="max-w-7xl mx-auto px-4 py-10 sm:py-16">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 mb-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TOP BRANDS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Supported Subscriptions</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {brands.map((brand, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-xl p-3.5 text-center hover:border-primary/50 hover:bg-card/80 transition cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span className="font-bold text-xs sm:text-sm text-slate-200">{brand}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-10 sm:py-16">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 mb-3 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>FAQ</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-2">Frequently Asked Questions</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Everything you need to know about instant digital subscription delivery.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {[
            {
              q: "How fast will I receive my subscription after ordering?",
              a: "Orders are processed instantly and delivered via WhatsApp or Email within 1 to 10 minutes after payment confirmation."
            },
            {
              q: "Are the subscriptions 100% genuine?",
              a: "Yes. All digital plans and software keys are 100% authentic with complete replacement warranty."
            },
            {
              q: "What if my subscription stops working?",
              a: "We provide complete replacement warranty for the full validity period. Our team replaces any issue immediately."
            }
          ].map((item, idx) => (
            <details key={idx} className="group bg-card border border-border rounded-xl p-4 sm:p-5 cursor-pointer">
              <summary className="flex items-center justify-between font-bold text-sm sm:text-base text-white">
                <span>{item.q}</span>
                <ChevronDown className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition" />
              </summary>
              <p className="mt-3 text-muted-foreground text-xs sm:text-sm leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div className="mt-10 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 text-center">
          <p className="text-xs sm:text-sm text-slate-300 mb-4 font-medium">Have questions? Our support team replies within minutes 24/7 on WhatsApp</p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-emerald-500 text-white font-extrabold rounded-xl hover:bg-emerald-600 transition shadow-lg text-sm"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp (+91 9156357156)</span>
          </a>
        </div>
      </section>

      {/* Trust Section */}
      <section className="max-w-7xl mx-auto px-4 py-10 sm:py-16 border-t border-white/10">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 mb-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SECURE &amp; TRUSTED</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold">Guaranteed Protection</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { icon: Lock, title: "SSL Encrypted", desc: "256-Bit SSL protection for all orders" },
            { icon: CheckCircle2, title: "Verified License", desc: "Official keys & genuine accounts" },
            { icon: RefreshCw, title: "Full Warranty", desc: "Free replacement during validity" },
            { icon: ShieldCheck, title: "All Devices", desc: "Supports PC, Mobile, Smart TV & Console" }
          ].map((item, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-5 text-center">
              <div className="flex justify-center mb-3">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-base mb-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
