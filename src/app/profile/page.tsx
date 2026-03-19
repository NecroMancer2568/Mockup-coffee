"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, LogOut, Package, Clock, CheckCircle, Coffee, ChevronRight } from "lucide-react";

type Order = {
  id: string;
  items: string;
  total: string;
  status: "Pending" | "Processing" | "Ready";
  date: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("aura_role");
    if (role !== "customer") {
      router.push("/auth");
      return;
    }

    const userData = localStorage.getItem("aura_user");
    if (userData) setUser(JSON.parse(userData));

    // Load or initialize mock orders
    const existingOrders = localStorage.getItem("aura_orders");
    if (!existingOrders) {
      const initialOrders: Order[] = [
        { id: "ORD-1092", items: "2x Mockup Signature Roast, 1x Almond Croissant", total: "$32.00", status: "Pending", date: new Date().toISOString() },
        { id: "ORD-1085", items: "1x Cold Brew Reserve", total: "$4.50", status: "Ready", date: new Date(Date.now() - 86400000).toISOString() },
      ];
      localStorage.setItem("aura_orders", JSON.stringify(initialOrders));
      setOrders(initialOrders);
    } else {
      setOrders(JSON.parse(existingOrders));
    }

    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("aura_role");
    localStorage.removeItem("aura_user");
    router.push("/");
  };

  if (loading) return null;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pending": return <Clock className="w-5 h-5 text-amber-500" />;
      case "Processing": return <Coffee className="w-5 h-5 text-blue-500" />;
      case "Ready": return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      default: return <Package className="w-5 h-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-background py-16 px-6">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Sidebar - Profile Info */}
        <div className="md:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl p-8 border border-muted shadow-sm sticky top-28"
          >
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
              <User className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-1">{user?.name}</h1>
            <p className="text-muted-foreground text-sm mb-8">{user?.email}</p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between py-3 border-b border-muted">
                <span className="text-sm font-medium text-muted-foreground">Local Branch</span>
                <span className="text-sm font-semibold text-foreground">Mockup Downtown</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-muted">
                <span className="text-sm font-medium text-muted-foreground">Reward Points</span>
                <span className="text-sm font-semibold text-primary">340 pts</span>
              </div>
            </div>

            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-accent-foreground bg-accent hover:bg-muted transition-colors"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </motion.div>
        </div>

        {/* Right Content - My Orders */}
        <div className="md:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 border border-muted shadow-sm min-h-[500px]"
          >
            <div className="flex items-center gap-3 mb-8">
              <Package className="w-7 h-7 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">My Orders</h2>
            </div>

            <div className="space-y-6">
              {orders.length === 0 ? (
                <div className="text-center py-20 bg-accent/30 rounded-2xl border border-dashed border-muted">
                  <p className="text-muted-foreground">You haven't placed any orders yet.</p>
                </div>
              ) : (
                orders.map((order, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={order.id} 
                    className="border border-muted rounded-2xl p-6 hover:shadow-md transition-shadow relative overflow-hidden group"
                  >
                    {/* Status accent edge */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                      order.status === "Pending" ? "bg-amber-400" :
                      order.status === "Processing" ? "bg-blue-400" : "bg-emerald-400"
                    }`} />
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold bg-muted px-2 py-1 rounded-md text-muted-foreground">{order.id}</span>
                          <span className="text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString()}</span>
                        </div>
                        <h3 className="font-semibold text-foreground text-lg mb-1">{order.items}</h3>
                        <p className="text-sm font-medium text-primary">{order.total}</p>
                      </div>
                      
                      <div className="flex items-center gap-4 bg-accent/30 px-4 py-3 rounded-xl border border-muted">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(order.status)}
                          <span className={`font-semibold text-sm ${
                            order.status === "Pending" ? "text-amber-600" :
                            order.status === "Processing" ? "text-blue-600" : "text-emerald-600"
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
