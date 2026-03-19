"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, LayoutDashboard, Clock, Coffee, CheckCircle, ChevronRight, Activity } from "lucide-react";

type Order = {
  id: string;
  items: string;
  total: string;
  status: "Pending" | "Processing" | "Ready";
  date: string;
};

export default function AdminPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState<{ name: string; email: string } | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("aura_role");
    if (role !== "admin") {
      router.push("/auth");
      return;
    }

    const userData = localStorage.getItem("aura_user");
    if (userData) setAdmin(JSON.parse(userData));

    const existingOrders = localStorage.getItem("aura_orders");
    if (existingOrders) {
      setOrders(JSON.parse(existingOrders));
    }

    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("aura_role");
    localStorage.removeItem("aura_user");
    router.push("/");
  };

  const updateOrderStatus = (orderId: string, currentStatus: string) => {
    const newStatus = currentStatus === "Pending" ? "Processing" : "Ready";
    
    // Optimistic UI Update
    const updatedOrders = orders.map((order) => {
      if (order.id === orderId) {
        return { ...order, status: newStatus as "Processing" | "Ready" };
      }
      return order;
    });

    setOrders(updatedOrders);
    localStorage.setItem("aura_orders", JSON.stringify(updatedOrders));
  };

  if (loading) return null;

  const pendingCount = orders.filter(o => o.status === "Pending").length;
  const processingCount = orders.filter(o => o.status === "Processing").length;
  const readyCount = orders.filter(o => o.status === "Ready").length;

  return (
    <div className="flex flex-col flex-1 bg-background min-h-screen">
      
      {/* Admin Header */}
      <header className="bg-foreground text-background py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center">
              <LayoutDashboard className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{admin?.name || "Admin Portal"}</h1>
              <p className="text-zinc-400 text-sm">Mockup Caffe Management System</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-5 py-2.5 rounded-full font-medium transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="flex-1 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {[
              { label: "Pending Approval", value: pendingCount, icon: <Clock className="w-6 h-6 text-amber-500" />, bg: "bg-amber-50", border: "border-amber-200" },
              { label: "Currently Processing", value: processingCount, icon: <Coffee className="w-6 h-6 text-blue-500" />, bg: "bg-blue-50", border: "border-blue-200" },
              { label: "Ready for Pickup", value: readyCount, icon: <CheckCircle className="w-6 h-6 text-emerald-500" />, bg: "bg-emerald-50", border: "border-emerald-200" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-3xl border ${stat.border} ${stat.bg} shadow-sm`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm border border-black/5">
                    {stat.icon}
                  </div>
                  <Activity className="w-5 h-5 text-black/20" />
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-1">{stat.value} <span className="text-lg font-medium text-muted-foreground ml-1">Orders</span></h3>
                <p className="text-sm font-semibold text-foreground/70">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Orders Table Region */}
          <div className="bg-white rounded-3xl border border-muted shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-muted bg-accent/30 flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Active Orders Queue</h2>
              <span className="text-sm font-medium bg-white px-3 py-1 rounded-full text-muted-foreground border border-muted shadow-sm">
                Live Updates Enabled
              </span>
            </div>

            <div className="p-8">
              {orders.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground">No orders in the system.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <AnimatePresence>
                    {orders.map((order) => (
                      <motion.div
                        key={order.id}
                        layout
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl border border-muted bg-background hover:border-primary/30 transition-colors gap-6"
                      >
                        <div className="flex flex-col gap-2 flex-1">
                          <div className="flex items-center gap-3">
                            <span className="font-mono font-bold text-sm bg-accent text-accent-foreground px-2 py-1 rounded-md border border-muted">{order.id}</span>
                            <span className="text-xs text-muted-foreground font-medium">{new Date(order.date).toLocaleString()}</span>
                          </div>
                          <h3 className="font-semibold text-foreground text-lg leading-snug">{order.items}</h3>
                          <span className="text-primary font-bold">{order.total}</span>
                        </div>

                        <div className="flex items-center gap-6 sm:pl-8 sm:border-l border-muted">
                          <div className="flex flex-col gap-1 w-28">
                            <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider">Status</span>
                            <div className="flex items-center gap-2">
                              {order.status === "Pending" && <Clock className="w-4 h-4 text-amber-500" />}
                              {order.status === "Processing" && <Coffee className="w-4 h-4 text-blue-500" />}
                              {order.status === "Ready" && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                              <span className={`font-semibold text-sm ${
                                order.status === "Pending" ? "text-amber-600" :
                                order.status === "Processing" ? "text-blue-600" : "text-emerald-600"
                              }`}>
                                {order.status}
                              </span>
                            </div>
                          </div>

                          {order.status !== "Ready" ? (
                            <button
                              onClick={() => updateOrderStatus(order.id, order.status)}
                              className="flex items-center gap-2 bg-primary hover:bg-accent-foreground text-primary-foreground px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95"
                            >
                              {order.status === "Pending" ? "Process Order" : "Mark Ready"}
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          ) : (
                            <div className="flex items-center justify-center w-[156px] py-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 font-bold text-sm gap-2">
                              <CheckCircle className="w-4 h-4" /> Completed
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
