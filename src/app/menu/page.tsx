"use client";

import { motion } from "framer-motion";
import { Coffee, MapPin, ShoppingBag, Calendar } from "lucide-react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Mockup Signature Roast",
    description: "Our classic medium-dark roast with notes of caramel and cocoa.",
    price: "$14.00",
    category: "Coffee Beans",
    image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?ixlib=rb-4.0.3&w=400&q=80",
  },
  {
    id: 2,
    name: "Ethiopian Yirgacheffe",
    description: "Light roast featuring floral aromas and bright citrus tasting notes.",
    price: "$18.00",
    category: "Coffee Beans",
    image: "https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?ixlib=rb-4.0.3&w=400&q=80",
  },
  {
    id: 3,
    name: "Vanilla Bean Latte",
    description: "Espresso with steamed milk and our house-made vanilla syrup.",
    price: "$5.50",
    category: "Beverage",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&w=400&q=80",
  },
  {
    id: 4,
    name: "Cold Brew Reserve",
    description: "Steeped for 18 hours. Smooth, bold, and highly caffeinated.",
    price: "$4.50",
    category: "Beverage",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?ixlib=rb-4.0.3&w=400&q=80",
  },
  {
    id: 5,
    name: "Almond Butter Croissant",
    description: "Flaky all-butter pastry filled with rich almond cream.",
    price: "$4.00",
    category: "Pastry",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&w=400&q=80",
  },
  {
    id: 6,
    name: "Matcha Pound Cake",
    description: "Dense, sweet pound cake infused with premium ceremonial matcha.",
    price: "$5.00",
    category: "Pastry",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&w=400&q=80",
  },
];

export default function MenuPage() {
  return (
    <div className="flex flex-col flex-1 bg-background pb-20">
      
      {/* Menu Header */}
      <section className="bg-primary/5 py-16 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Coffee className="w-10 h-10 text-primary mb-4 mx-auto" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-primary italic">Menu</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Explore our artisan crafted coffee and fresh pastries. Order online or book a table to enjoy them in our space.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid Content */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Menu Items (Takes up 2/3 width on LG) */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-8 text-foreground flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-primary" /> Offerings
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {products.map((product, index) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group bg-white rounded-2xl border border-muted shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="h-48 relative overflow-hidden bg-muted">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold rounded-md text-foreground">
                      {product.category}
                    </div>
                  </div>
                  
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-lg text-foreground">{product.name}</h3>
                      <span className="font-semibold text-primary">{product.price}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {product.description}
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <button className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg font-medium text-sm transition-colors hover:bg-accent-foreground">
                        Order Now
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar (Takes up 1/3 width on LG) */}
          <div className="flex flex-col gap-8">
            {/* Find Us Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-accent rounded-3xl p-8 border border-primary/10 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
              <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2 relative z-10">
                <MapPin className="w-6 h-6 text-primary" /> Nearest Branch
              </h2>
              <div className="flex flex-col gap-4 relative z-10">
                <div className="bg-white rounded-xl p-5 shadow-sm">
                  <h3 className="font-semibold text-foreground mb-1">Mockup Downtown</h3>
                  <p className="text-sm text-muted-foreground mb-3">123 Coffee Lane, Central Hub<br/>NY 10001</p>
                  <div className="text-xs font-medium text-emerald-600 bg-emerald-50 inline-block px-2 py-1 rounded-md mb-4">
                    Open till 9:00 PM
                  </div>
                  <button className="w-full border border-primary text-primary py-2 rounded-lg font-medium text-sm transition-colors hover:bg-primary/5">
                    Get Directions
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Book Table Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-primary text-primary-foreground rounded-3xl p-8 shadow-lg shadow-primary/20 relative overflow-hidden"
            >
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-3xl mix-blend-overlay" />
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 relative z-10">
                <Calendar className="w-6 h-6" /> Book a Table
              </h2>
              <p className="text-primary-foreground/90 text-sm mb-6 relative z-10">
                Planning to visit, study, or have a meeting? Secure your favorite spot in advance.
              </p>
              <button className="relative z-10 w-full bg-white text-primary py-3 rounded-xl font-bold shadow-sm transition-transform hover:scale-[1.02]">
                Reserve Now
              </button>
            </motion.div>
          </div>

        </div>
      </section>

    </div>
  );
}
