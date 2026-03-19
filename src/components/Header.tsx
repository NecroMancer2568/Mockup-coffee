"use client";

import Link from "next/link";
import { Coffee, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [user, setUser] = useState<{name: string; email: string; role: string} | null>(null);

  // Re-run this check whenever the route changes
  useEffect(() => {
    const role = localStorage.getItem("aura_role");
    const storedUser = localStorage.getItem("aura_user");
    if (role && storedUser) {
      setUser({ ...JSON.parse(storedUser), role });
    } else {
      setUser(null);
    }
  }, [pathname]);

  const links = [
    { name: "Menu", path: "/menu" },
    { name: "Community", path: "/community" },
    { name: "Contact Sales", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-muted bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* TOP LEFT SECTION: Logo and Profile User Info */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-primary">
            <Coffee className="h-7 w-7" />
            <span className="text-2xl font-bold tracking-tight text-foreground hidden sm:block">
              Mockup <span className="text-primary italic">Caffe</span>
            </span>
          </Link>

          {/* User Profile Button on Top Left, as expected! */}
          {user && (
            <Link 
              href={user.role === "admin" ? "/admin" : "/profile"} 
              className="flex items-center gap-2.5 bg-accent/20 rounded-full pr-4 pl-1.5 py-1.5 border border-muted hover:border-primary/50 hover:bg-accent/40 transition-colors"
              title="Go to Dashboard"
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold leading-none text-foreground">{user.name}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary mt-1 leading-none">{user.role}</span>
              </div>
            </Link>
          )}
        </div>
        
        <nav className="hidden lg:flex flex-1 justify-center gap-8">
          {links.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`relative text-base font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute -bottom-[27px] left-0 right-0 h-[3px] rounded-t-lg bg-primary"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* TOP RIGHT SECTION: Auth button or Dashboard depending on state */}
        <div className="flex items-center gap-4">
          {!user ? (
            <Link
              href="/auth"
              className="group flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-accent-foreground hover:shadow-md"
            >
              <User className="h-4 w-4 transition-transform group-hover:scale-110" />
              <span>Login / Register</span>
            </Link>
          ) : (
            <Link
              href={user.role === "admin" ? "/admin" : "/profile"}
              className="group flex items-center gap-2 rounded-full border-2 border-primary bg-background px-5 py-2 text-sm font-semibold text-primary transition-all hover:bg-primary/5 hover:shadow-sm"
            >
              <span>{user.role === "admin" ? "Admin Panel" : "My Orders"}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
