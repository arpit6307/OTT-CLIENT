import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ShieldCheck, CheckCircle2, Zap, MessageSquare, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { useCart } from "@/contexts/CartContext";

const WHATSAPP_NUMBER = "919156357156";

export default function Cart() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="min-h-[500px] flex flex-col items-center justify-center max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <ShoppingBag className="w-20 h-20 mx-auto text-muted-foreground mb-6" />
            <h2 className="text-2xl font-bold mb-3">No products in your cart</h2>
            <p className="text-muted-foreground mb-8 text-sm">
              Your shopping cart is currently empty. Explore our genuine digital subscriptions catalog!
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary to-accent text-white font-extrabold rounded-xl hover:opacity-90 transition shadow-lg text-sm"
            >
              <span>RETURN TO SHOP</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <h1 className="text-2xl sm:text-4xl font-extrabold mb-6 sm:mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="glass-card p-4 sm:p-6 border border-white/10">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex flex-col xs:flex-row items-start xs:items-center gap-4 pb-6 mb-6 border-b border-white/10 last:border-0 last:mb-0 last:pb-0"
                >
                  {/* Product Image */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-muted flex-shrink-0"
                  />

                  {/* Product Details */}
                  <div className="flex-1 w-full">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-white text-sm sm:text-base mb-1 line-clamp-2">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-muted-foreground uppercase font-semibold mb-3">
                          {item.product.category}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
                        title="Remove Item"
                      >
                        <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              Math.max(1, item.quantity - 1)
                            )
                          }
                          className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/10 transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-bold text-sm text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/10 transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="text-base sm:text-lg font-black text-primary">
                          ₹{item.product.price * item.quantity}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          ₹{item.product.price} each
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="text-right text-xs text-muted-foreground mt-4 pt-4 border-t border-white/10">
                <button
                  onClick={clearCart}
                  className="text-red-400 hover:text-red-300 font-bold transition flex items-center gap-1.5 ml-auto"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Continue Shopping */}
            <div className="mt-6">
              <Link
                to="/shop"
                className="text-primary hover:text-primary/80 transition font-bold text-sm inline-flex items-center gap-1"
              >
                &larr; Continue Shopping
              </Link>
            </div>
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-24 border border-white/10">
              <h2 className="text-lg font-bold mb-6">Order Summary</h2>

              <div className="space-y-3.5 mb-6 pb-6 border-b border-white/10 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-bold text-white">₹{total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Digital Delivery:</span>
                  <span className="text-emerald-400 font-bold text-xs uppercase">FREE INSTANT</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Taxes:</span>
                  <span className="font-bold text-white">₹0</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6 text-lg font-black">
                <span>Total Amount:</span>
                <span className="text-primary text-2xl">₹{total}</span>
              </div>

              <Link
                to="/checkout"
                className="w-full block text-center bg-gradient-to-r from-primary to-accent text-white font-extrabold py-3.5 rounded-xl hover:opacity-90 transition mb-3 shadow-lg text-sm"
              >
                PROCEED TO CHECKOUT
              </Link>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I'd like to place an order for my cart items worth Rs. ${total}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-extrabold py-3.5 rounded-xl hover:bg-emerald-500 hover:text-white transition text-center flex items-center justify-center gap-2 text-sm shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                ORDER VIA WHATSAPP (+91 9156357156)
              </a>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-white/10 text-xs text-slate-300 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>256-Bit SSL Encrypted Checkout</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Instant Delivery via WhatsApp &amp; Email</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>100% Genuine Replacement Warranty</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
