import { useParams, Link } from "react-router-dom";
import { 
  ChevronLeft, Star, Share2, Heart, CheckCircle2, MessageSquare, 
  CreditCard, Wallet, Smartphone, ShieldCheck, ShoppingBag, Zap, Check 
} from "lucide-react";
import Layout from "@/components/Layout";
import { getStoredProducts } from "@/lib/products";
import { useCart } from "@/contexts/CartContext";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "919156357156";

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const allProducts = useMemo(() => getStoredProducts(), []);
  const product = allProducts.find((p) => p.id === productId);

  const relatedProducts = product
    ? allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
    : [];

  if (!product) {
    return (
      <Layout>
        <div className="min-h-[500px] flex items-center justify-center max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-3">Product Not Found</h2>
            <Link
              to="/shop"
              className="inline-block text-primary hover:text-primary/80 font-semibold transition"
            >
              &larr; Back to Shop
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const whatsappMessage = `Hi! I'm interested in purchasing ${product.name} (Price: Rs. ${product.price}). Can you help me proceed?`;
  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  const paymentMethods = [
    { name: "UPI / QR", icon: Smartphone },
    { name: "NetBanking", icon: CreditCard },
    { name: "Cards", icon: Wallet },
    { name: "Instant Delivery", icon: Zap },
    { name: "SSL Secure", icon: ShieldCheck },
    { name: "24/7 Warranty", icon: CheckCircle2 },
  ];

  return (
    <Layout>
      <div className="bg-gradient-to-b from-primary/10 to-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/shop"
              className="p-1.5 glass rounded-lg hover:text-primary transition"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
            <nav className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground overflow-x-auto whitespace-nowrap">
              <Link to="/" className="hover:text-primary transition">Home</Link>
              <span>/</span>
              <Link to="/shop" className="hover:text-primary transition">Shop</Link>
              <span>/</span>
              <span className="text-white font-semibold">{product.category}</span>
            </nav>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 sm:mb-16">
          {/* Product Image */}
          <div className="relative">
            <div className="relative bg-muted rounded-2xl overflow-hidden aspect-square flex items-center justify-center border border-white/10 shadow-2xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.discount > 0 && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-primary to-accent text-white px-3 py-1.5 rounded-lg font-black text-sm shadow-lg">
                  -{product.discount}% OFF
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                {product.category}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold mb-3 leading-tight text-white">
                {product.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mb-5 leading-relaxed">
                {product.description}
              </p>

              {product.rating && (
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-4 h-4 sm:w-5 sm:h-5",
                          i < Math.round(product.rating || 0)
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground font-semibold">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="mb-6 pb-6 border-b border-white/10">
              <div className="flex items-baseline gap-3 mb-2">
                <div className="text-3xl sm:text-4xl font-black text-primary">
                  ₹{product.price}
                </div>
                <div className="text-lg text-muted-foreground line-through">
                  ₹{product.originalPrice}
                </div>
                <div className="text-xs sm:text-sm font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  Save ₹{product.originalPrice - product.price}
                </div>
              </div>
              {product.inStock ? (
                <div className="text-emerald-400 text-xs sm:text-sm font-semibold flex items-center gap-1.5 mt-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>In Stock &bull; Ready for Instant Delivery</span>
                </div>
              ) : (
                <div className="text-red-400 text-sm font-semibold">Out of Stock</div>
              )}
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Select Quantity
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-xl border border-white/20 bg-card hover:bg-muted transition font-bold text-lg"
                >
                  &minus;
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center bg-input border border-border rounded-xl py-2 font-bold text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-xl border border-white/20 bg-card hover:bg-muted transition font-bold text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-accent text-white font-extrabold py-3.5 rounded-xl hover:bg-accent/90 transition text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  <ShoppingBag className="w-4 h-4" />
                  ADD TO CART
                </button>
                <Link
                  to="/checkout"
                  className="w-full text-center bg-gradient-to-r from-primary to-accent text-white font-extrabold py-3.5 rounded-xl hover:opacity-90 transition text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  BUY NOW
                </Link>
              </div>

              <a
                href={whatsappURL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-extrabold py-3.5 rounded-xl hover:bg-emerald-500 hover:text-white transition text-center flex items-center justify-center gap-2 text-sm shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                Inquire &amp; Buy on WhatsApp (+91 9156357156)
              </a>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="glass-card p-6 sm:p-8 mb-12 border border-white/10">
          <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            Features Included
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Instant Delivery via WhatsApp & Email",
              "100% Official & Genuine Subscription",
              "Works on Mobile, PC, Laptop & Smart TV",
              "Complete Replacement Warranty",
              "Safe & Easy Activation Process",
              "24/7 Dedicated Customer Support",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-200">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="glass-card p-6 sm:p-8 mb-12 border border-white/10">
          <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            Guaranteed Safe &amp; Trusted Checkout
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {paymentMethods.map((method, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:border-primary/40 transition"
              >
                <method.icon className="w-6 h-6 text-primary mb-2" />
                <span className="text-xs font-bold text-slate-200">{method.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {relatedProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="glass-card border border-white/10 overflow-hidden hover:bg-white/10 transition group flex flex-col justify-between"
                >
                  <div className="relative bg-muted aspect-video sm:aspect-square overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    {p.discount > 0 && (
                      <div className="absolute top-2 left-2 bg-primary text-white px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold">
                        -{p.discount}%
                      </div>
                    )}
                  </div>
                  <div className="p-3 sm:p-4">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">
                      {p.category}
                    </p>
                    <h3 className="font-bold text-xs sm:text-sm mb-2 line-clamp-2 text-white group-hover:text-primary transition">
                      {p.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-base sm:text-lg font-black text-primary">₹{p.price}</span>
                      <span className="text-xs text-muted-foreground line-through">₹{p.originalPrice}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
