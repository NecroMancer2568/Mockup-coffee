"use client";

import { motion, AnimatePresence } from "framer-motion";
import { User, ShieldCheck, Mail, Lock, LogIn, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "admin">("customer");
  const [error, setError] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    const activeRole = localStorage.getItem("aura_role");
    if (activeRole === "admin") router.push("/admin");
    else if (activeRole === "customer") router.push("/"); // Standard redirect is to landing as requested, or /profile
  }, [router]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("aura_users") || "[]");

    if (isLogin) {
      const user = users.find((u: any) => u.email === email && u.password === password);
      if (!user) {
        setError("Invalid email or password");
        return;
      }
      
      localStorage.setItem("aura_role", user.role);
      localStorage.setItem("aura_user", JSON.stringify({ name: user.name, email: user.email }));
      
      router.push(user.role === "admin" ? "/admin" : "/");
    } else {
      if (users.find((u: any) => u.email === email)) {
        setError("User with this email already exists");
        return;
      }

      const newUser = { name, email, password, role };
      users.push(newUser);
      
      localStorage.setItem("aura_users", JSON.stringify(users));
      localStorage.setItem("aura_role", role);
      localStorage.setItem("aura_user", JSON.stringify({ name, email }));
      
      router.push(role === "admin" ? "/admin" : "/");
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-background items-center justify-center py-20 px-6">
      <div className="max-w-md w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground mb-4">
            {isLogin ? "Welcome Back" : "Join Mockup Caffe"}
          </h1>
          <p className="text-muted-foreground">
            {isLogin ? "Enter your credentials to access your account." : "Create a new profile to get started."}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white border border-muted rounded-3xl p-8 shadow-xl shadow-primary/5"
        >
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium mb-6 border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-5">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 overflow-hidden"
                >
                  <label className="text-sm font-semibold text-foreground">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dohn Joe" 
                      className="w-full bg-accent/30 border border-muted rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com" 
                  className="w-full bg-accent/30 border border-muted rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full bg-accent/30 border border-muted rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 overflow-hidden"
                >
                  <label className="text-sm font-semibold text-foreground">Select Registration Role</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setRole("customer")}
                      className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                        role === "customer" 
                        ? "border-primary bg-primary/5 text-primary" 
                        : "border-muted bg-white text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      <User className="w-4 h-4" /> Customer
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole("admin")}
                      className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                        role === "admin" 
                        ? "border-foreground bg-foreground/5 text-foreground" 
                        : "border-muted bg-white text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" /> Admin
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              type="submit" 
              className="w-full bg-primary hover:bg-accent-foreground text-primary-foreground py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md group mt-4 !mt-8"
            >
              {isLogin ? (
                <>Sign In <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
              ) : (
                <>Create Account <UserPlus className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" /></>
              )}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-muted pt-6">
            <p className="text-sm text-muted-foreground">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
                className="ml-2 font-semibold text-primary hover:underline focus:outline-none"
              >
                {isLogin ? "Register now" : "Log in"}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
