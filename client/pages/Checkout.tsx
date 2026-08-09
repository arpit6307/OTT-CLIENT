import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ChevronLeft, Check, CheckCircle2, MessageSquare, ShieldCheck, Lock, ShoppingBag } from "lucide-react";
import Layout from "@/components/Layout";
import { useCart } from "@/contexts/CartContext";

const WHATSAPP_NUMBER = "919156357156";

interface OrderData {
  id: string;
  timestamp: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    total: number;
  }>;
  subtotal: number;
  discount: number;
  total: number;
  userEmail: string;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const [userEmail, setUserEmail] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    if (savedEmail) {
      setUserEmail(savedEmail);
    }
  }, []);

  if (items.length === 0) {
    return (
      <Layout>
        <div className="min-h-[500px] flex flex-col items-center justify-center max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-3">Your cart is empty</h2>
            <Link
              to="/shop"
              className="inline-block text-primary hover:text-primary/80 font-semibold transition"
            >
              &larr; Continue Shopping
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const generateOrderId = () => {
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `PS-${timestamp}-${random}`;
  };

  const formatOrderMessage = (order: OrderData) => {
    let message = `*NEW ORDER CONFIRMATION*\n`;
    message += `-----------------------------------\n`;
    message += `Order ID: ${order.id}\n`;
    message += `Date/Time: ${order.timestamp}\n`;
    message += `Customer Email: ${order.userEmail}\n`;
    message += `-----------------------------------\n\n`;
    message += `*PURCHASED ITEMS:*\n`;

    order.items.forEach((item, idx) => {
      message += `${idx + 1}. ${item.name}\n`;
      message += `   Price: Rs. ${item.price} | Qty: ${item.quantity} | Subtotal: Rs. ${item.total}\n`;
    });

    message += `\n-----------------------------------\n`;
    message += `*TOTAL AMOUNT:* Rs. ${order.total}\n`;
    message += `-----------------------------------\n`;
    message += `Please confirm my order and share delivery details. Thank you!`;

    return message;
  };

  const handlePlaceOrder = () => {
    if (!userEmail) {
      setShowLoginModal(true);
      return;
    }

    const newOrderId = generateOrderId();
    setOrderId(newOrderId);

    const now = new Date();
    const dateTime = now.toLocaleDateString() + " " + now.toLocaleTimeString();

    const orderData: OrderData = {
      id: newOrderId,
      timestamp: dateTime,
      items: items.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        total: item.product.price * item.quantity,
      })),
      subtotal: total,
      discount: 0,
      total: total,
      userEmail: userEmail,
    };

    const message = formatOrderMessage(orderData);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // Store order in localStorage
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push(orderData);
    localStorage.setItem("orders", JSON.stringify(orders));

    setOrderPlaced(true);

    // Redirect to WhatsApp after brief delay
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      clearCart();
      setTimeout(() => {
        navigate("/");
      }, 1000);
    }, 2000);
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        {!orderPlaced ? (
          <>
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <Link
                to="/cart"
                className="p-2 glass rounded-lg hover:text-primary transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </Link>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Checkout</h1>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Order Summary */}
              <div className="lg:col-span-2 space-y-6">
                <div className="glass-card p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-primary" />
                    Order Summary
                  </h2>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-4 pb-4 border-b border-white/10 last:border-0"
                      >
                        <div className="flex items-center gap-3 sm:gap-4">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover bg-muted flex-shrink-0"
                          />
                          <div>
                            <h3 className="font-bold text-sm sm:text-base text-white line-clamp-2">{item.product.name}</h3>
                            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                              Quantity: <span className="text-white font-semibold">{item.quantity}</span>
                            </p>
                          </div>
                        </div>
                        <div className="text-right self-end xs:self-auto">
                          <p className="font-extrabold text-base sm:text-lg text-primary">
                            ₹{item.product.price * item.quantity}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ₹{item.product.price} each
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* User Email */}
                <div className="glass-card p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    Delivery Email Address
                  </h2>
                  {userEmail ? (
                    <div className="flex items-center justify-between p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                      <div>
                        <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-1">Confirmed Delivery Account</p>
                        <span className="font-bold text-white text-sm sm:text-base">{userEmail}</span>
                      </div>
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                    </div>
                  ) : (
                    <div className="text-slate-300 text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-white/5 border border-white/10 rounded-xl">
                      <p>Please enter your email to receive instant account activation details.</p>
                      <button
                        onClick={() => setShowLoginModal(true)}
                        className="px-4 py-2 bg-primary text-white font-bold rounded-lg text-xs hover:bg-primary/90 transition flex-shrink-0"
                      >
                        Enter Email
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Order Total */}
              <div className="lg:col-span-1">
                <div className="glass-card p-6 sm:p-8 sticky top-24">
                  <h2 className="text-xl font-bold mb-6">Payment Overview</h2>

                  <div className="space-y-3.5 mb-6 pb-6 border-b border-white/10 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Items Subtotal:</span>
                      <span className="font-bold text-white">₹{total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Digital Instant Delivery:</span>
                      <span className="text-emerald-400 font-bold uppercase text-xs">FREE INSTANT</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Taxes & Fees:</span>
                      <span className="font-bold text-white">₹0</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-6 text-lg sm:text-xl font-extrabold">
                    <span>Total Amount:</span>
                    <span className="text-primary text-2xl">₹{total}</span>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    className="w-full bg-gradient-to-r from-primary via-accent to-pink-500 text-white font-extrabold py-4 rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <MessageSquare className="w-5 h-5" />
                    {userEmail ? "Place Order on WhatsApp" : "Login & Place Order"}
                  </button>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <Lock className="w-4 h-4 text-emerald-400" />
                    <span>256-Bit SSL Encrypted Order Processing</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* Order Success Message */
          <div className="max-w-2xl mx-auto py-8">
            <div className="glass-card p-8 sm:p-12 text-center border-emerald-500/30">
              <div className="w-20 h-20 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-black mb-3">Order Generated Successfully!</h2>
              <p className="text-muted-foreground text-sm mb-6">
                Your order invoice has been generated with ID:
              </p>
              <div className="bg-white/5 border border-white/20 rounded-xl p-4 mb-8 max-w-md mx-auto">
                <p className="font-mono text-xl font-extrabold text-primary tracking-wide">
                  {orderId}
                </p>
              </div>
              <p className="text-sm text-slate-300 mb-8">
                Opening WhatsApp automatically to send your order details to support...
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition shadow-lg"
              >
                <MessageSquare className="w-5 h-5" />
                Open WhatsApp Manually
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card max-w-md w-full p-6 sm:p-8 border border-white/20">
            <h2 className="text-xl sm:text-2xl font-bold mb-3">Enter Delivery Email</h2>
            <p className="text-xs sm:text-sm text-muted-foreground mb-6">Enter your email address where your digital subscription details will be sent.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const email = (e.target as any).email.value;
                if (email) {
                  localStorage.setItem("userEmail", email);
                  setUserEmail(email);
                  setShowLoginModal(false);
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="yourname@gmail.com"
                  className="w-full bg-input border border-border rounded-xl px-4 py-3 text-white placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition shadow-md"
              >
                Confirm & Continue
              </button>
              <button
                type="button"
                onClick={() => setShowLoginModal(false)}
                className="w-full bg-white/5 border border-white/10 text-slate-300 font-semibold py-2.5 rounded-xl hover:bg-white/10 transition text-sm"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
