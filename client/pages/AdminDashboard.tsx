import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Edit, Plus, LogOut, ShoppingBag, Package, CheckCircle, Clock, MessageSquare } from "lucide-react";
import Layout from "@/components/Layout";
import { getStoredProducts, saveStoredProducts, Product } from "@/lib/products";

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
  status?: "Pending" | "Completed" | "Cancelled";
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: "",
    description: "",
    category: "",
    price: 0,
    originalPrice: 0,
    discount: 0,
    image: "",
    inStock: true,
  });

  // Check if admin is logged in & load stored data
  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");
    if (!adminToken) {
      navigate("/admin-login");
      return;
    }

    // Load products
    setProducts(getStoredProducts());

    // Load orders
    try {
      const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
      setOrders(savedOrders.map((o: any) => ({ ...o, status: o.status || "Pending" })));
    } catch (e) {
      setOrders([]);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    navigate("/");
  };

  const handleAddProduct = () => {
    setEditingId(null);
    setFormData({
      name: "",
      description: "",
      category: "OTT Store",
      price: 0,
      originalPrice: 0,
      discount: 0,
      image: "https://images.unsplash.com/photo-1611339555312-e607c25352ba?w=400&h=300&fit=crop",
      inStock: true,
    });
    setIsFormOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingId(product.id);
    setFormData(product);
    setIsFormOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.category || !formData.price) {
      alert("Please fill in all required fields");
      return;
    }

    let updated: Product[];
    if (editingId) {
      updated = products.map((p) =>
        p.id === editingId ? ({ ...p, ...formData } as Product) : p
      );
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        name: formData.name || "",
        description: formData.description || "",
        category: formData.category || "OTT Store",
        price: Number(formData.price) || 0,
        originalPrice: Number(formData.originalPrice) || Number(formData.price) || 0,
        discount: Number(formData.discount) || 0,
        image: formData.image || "https://images.unsplash.com/photo-1611339555312-e607c25352ba?w=400&h=300&fit=crop",
        inStock: formData.inStock ?? true,
      };
      updated = [newProduct, ...products];
    }

    setProducts(updated);
    saveStoredProducts(updated);
    setIsFormOpen(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      saveStoredProducts(updated);
    }
  };

  const handleUpdateOrderStatus = (orderId: string, status: "Pending" | "Completed" | "Cancelled") => {
    const updatedOrders = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm("Delete this order entry?")) {
      const updatedOrders = orders.filter((o) => o.id !== orderId);
      setOrders(updatedOrders);
      localStorage.setItem("orders", JSON.stringify(updatedOrders));
    }
  };

  const adminEmail = localStorage.getItem("adminEmail");

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Logged in as: <span className="text-primary font-semibold">{adminEmail}</span></p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-500/20 text-red-400 border border-red-500/30 font-bold rounded-lg hover:bg-red-500 hover:text-white transition w-fit"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-border mb-8 gap-4">
          <button
            onClick={() => setActiveTab("products")}
            className={`flex items-center gap-2 px-6 py-3 font-bold border-b-2 transition ${
              activeTab === "products"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-white"
            }`}
          >
            <Package className="w-5 h-5" />
            Products Management ({products.length})
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`flex items-center gap-2 px-6 py-3 font-bold border-b-2 transition ${
              activeTab === "orders"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-white"
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            Customer Orders ({orders.length})
          </button>
        </div>

        {activeTab === "products" ? (
          <>
            {/* Add Product Button */}
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-xl font-bold">Product Catalog</h2>
              <button
                onClick={handleAddProduct}
                className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-lg hover:opacity-90 transition shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Add New Product
              </button>
            </div>

            {/* Products Table */}
            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-white/5">
                      <th className="text-left p-4 font-bold">Product</th>
                      <th className="text-left p-4 font-bold">Category</th>
                      <th className="text-left p-4 font-bold">Price</th>
                      <th className="text-left p-4 font-bold">Discount</th>
                      <th className="text-left p-4 font-bold">Stock</th>
                      <th className="text-center p-4 font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-border hover:bg-white/5 transition">
                        <td className="p-4 flex items-center gap-3">
                          <img src={product.image} alt={product.name} className="w-12 h-12 rounded object-cover bg-muted" />
                          <span className="font-semibold text-sm line-clamp-1">{product.name}</span>
                        </td>
                        <td className="p-4 text-sm">{product.category}</td>
                        <td className="p-4 font-bold text-primary">₹{product.price}</td>
                        <td className="p-4 text-sm">{product.discount}%</td>
                        <td className="p-4">
                          <span className={product.inStock ? "text-green-400 font-semibold text-sm" : "text-red-400 font-semibold text-sm"}>
                            {product.inStock ? "In Stock" : "Out of Stock"}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-3">
                            <button onClick={() => handleEditProduct(product)} className="p-2 hover:bg-blue-500/20 text-blue-400 rounded transition" title="Edit">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteProduct(product.id)} className="p-2 hover:bg-red-500/20 text-red-400 rounded transition" title="Delete">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          /* ORDERS TAB */
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2">Received Orders</h2>
              <p className="text-sm text-muted-foreground">Manage recent customer subscriptions orders submitted via checkout.</p>
            </div>

            {orders.length === 0 ? (
              <div className="glass-card p-12 text-center">
                <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-bold mb-2">No Orders Received Yet</h3>
                <p className="text-muted-foreground text-sm">When customers place orders, they will show up here automatically.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div key={order.id} className="glass-card p-6 border border-white/20 hover:border-primary/50 transition">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4 pb-4 border-b border-border">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-mono font-bold text-primary text-lg">{order.id}</span>
                          <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                            order.status === "Completed" ? "bg-green-500/20 text-green-400 border border-green-500/40" :
                            order.status === "Cancelled" ? "bg-red-500/20 text-red-400 border border-red-500/40" :
                            "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40"
                          }`}>
                            {order.status || "Pending"}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">{order.timestamp} • Customer: <span className="text-white font-medium">{order.userEmail}</span></p>
                      </div>

                      <div className="flex items-center gap-3">
                        <select
                          value={order.status || "Pending"}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as any)}
                          className="bg-card border border-border text-xs rounded-lg px-3 py-2 text-white font-semibold cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <a
                          href={`https://wa.me/919156357156?text=${encodeURIComponent(`Hi, regarding your Order ${order.id} on OTT24x7:`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-lg transition"
                          title="Chat Customer on WhatsApp"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => handleDeleteOrder(order.id)}
                          className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition"
                          title="Delete Order Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm py-1 border-b border-white/5 last:border-0">
                          <div>
                            <span className="font-semibold text-white">{item.name}</span>
                            <span className="text-muted-foreground text-xs ml-2">x{item.quantity}</span>
                          </div>
                          <span className="font-bold text-primary">₹{item.total}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-2 text-base font-bold">
                      <span>Total Amount:</span>
                      <span className="text-xl text-primary">₹{order.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Product Form Modal */}
        {isFormOpen && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 glass-card border-b p-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                  {editingId ? "Edit Product" : "Add New Product"}
                </h2>
                <button onClick={() => setIsFormOpen(false)} className="text-muted-foreground hover:text-white transition text-xl">✕</button>
              </div>

              <form onSubmit={handleSaveProduct} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Product Name *</label>
                  <input type="text" value={formData.name || ""} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary outline-none" required />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Description</label>
                  <textarea value={formData.description || ""} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-white resize-none focus:ring-2 focus:ring-primary outline-none" />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Category *</label>
                    <select value={formData.category || "OTT Store"} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary outline-none">
                      <option value="OTT Store">OTT Store</option>
                      <option value="PREMIUM">Premium</option>
                      <option value="MS OFFICE">MS Office</option>
                      <option value="WINDOWS">Windows</option>
                      <option value="AI TOOLS">AI Tools</option>
                      <option value="OFFICE">Office</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Price (₹) *</label>
                    <input type="number" value={formData.price || 0} onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })} className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary outline-none" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Original Price (₹)</label>
                    <input type="number" value={formData.originalPrice || 0} onChange={(e) => setFormData({ ...formData, originalPrice: parseInt(e.target.value) || 0 })} className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary outline-none" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Discount %</label>
                    <input type="number" value={formData.discount || 0} onChange={(e) => setFormData({ ...formData, discount: parseInt(e.target.value) || 0 })} className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Image URL</label>
                  <input type="url" value={formData.image || ""} onChange={(e) => setFormData({ ...formData, image: e.target.value })} className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary outline-none" />
                </div>

                <div className="flex items-center gap-3">
                  <input type="checkbox" id="inStock" checked={formData.inStock ?? true} onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })} className="w-4 h-4 cursor-pointer accent-primary" />
                  <label htmlFor="inStock" className="text-sm font-semibold cursor-pointer">In Stock</label>
                </div>

                <div className="flex gap-3 pt-4 border-t border-border">
                  <button type="submit" className="flex-1 bg-gradient-to-r from-primary to-accent text-white font-bold py-3 rounded-lg hover:opacity-90 transition">
                    {editingId ? "Update Product" : "Save Product"}
                  </button>
                  <button type="button" onClick={() => setIsFormOpen(false)} className="flex-1 bg-muted text-white font-bold py-3 rounded-lg hover:bg-muted/80 transition">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

