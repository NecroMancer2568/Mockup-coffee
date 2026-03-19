"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowRight, Coffee, Star, MapPin } from "lucide-react";
import { useRef } from "react";

function SequenceFrame({ index, totalFrames, scrollYProgress }: { index: number, totalFrames: number, scrollYProgress: MotionValue<number> }) {
  const segment = 1 / (totalFrames - 1);
  const fadeStart = (index - 1) * segment;
  const fadeEnd = index * segment;

  // We map the native scroll progress to 0 -> 1 for precisely this frame's segment
  const mappedOpacity = useTransform(scrollYProgress, [fadeStart, fadeEnd], [0, 1]);
  
  // Layer 0 sits at the back full opacity permanently, the rest fade organically over it
  const opacity = index === 0 ? 1 : mappedOpacity;

  return (
    <motion.div style={{ opacity, zIndex: index }} className="absolute inset-0 w-full h-full">
      <Image
        src={`/sequence/${index + 1}.png`}
        alt={`Sequence Frame ${index + 1}`}
        fill
        priority // Ensures image is fully loaded before the user scrolls
        quality={90}
        className="object-cover"
      />
    </motion.div>
  );
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const totalFrames = 7; 

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Fade out the subtle scroll reminder almost immediately
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <div className="flex flex-col flex-1 bg-background relative">
      
      {/* Fixed Animation Background - Replaces React state looping with raw Framer DOM injections */}
      <div className="fixed inset-0 z-0 bg-black overflow-hidden pointer-events-none">
        {Array.from({ length: totalFrames }).map((_, i) => (
          <SequenceFrame 
            key={i} 
            index={i} 
            totalFrames={totalFrames} 
            scrollYProgress={scrollYProgress} 
          />
        ))}
      </div>

      {/* Dynamic Scroll Sequence - HTML Spacer to drive useScroll logic securely */}
      <div ref={containerRef} className="relative h-[400vh] w-full z-10">
        
        {/* Sticky scroll hint that stays visible while scrolling the spacer */}
        <div className="sticky top-0 h-screen w-full pointer-events-none flex flex-col items-center justify-end pb-10">
          <motion.div 
             className="flex flex-col items-center text-white/40 gap-4"
             animate={{ y: [0, 8, 0] }}
             transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
             style={{ opacity: scrollHintOpacity }}
          >
             <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
             <div className="w-px h-16 bg-gradient-to-b from-white/30 to-transparent" />
          </motion.div>
        </div>
      </div>

      {/* Landing Page Content - Renders smoothly OVER the final sequence frame as the user scrolls further out of 400vh */}
      <section className="relative z-20 bg-background border-t border-muted shadow-[0_-10px_40px_rgba(0,0,0,0.15)] flex flex-col">
        
        {/* Isolated Hero Text */}
        <div className="py-32 px-6 flex flex-col items-center text-center max-w-4xl mx-auto">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-8"
            >
              <Coffee className="w-4 h-4" />
              <span>Discover the Perfect Blend</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 drop-shadow-sm leading-tight">
              Elevate Your <br />
              <span className="text-primary italic">Coffee Experience.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Reserve your favorite table, pre-order artisanal roasts, and join a vibrant community of coffee enthusiasts—all in one place.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Link 
                href="/menu"
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-primary border border-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-xl transition-all hover:bg-accent-foreground hover:scale-105"
              >
                Explore Menu <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="/community"
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-background px-8 py-4 text-base font-semibold text-foreground transition-all hover:border-primary hover:bg-primary/5"
              >
                Join Community
              </Link>
            </div>
        </div>

        {/* Shop Overview Block */}
        <div className="py-24 px-6 bg-accent border-t border-muted w-full">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="relative grid grid-cols-2 gap-4 h-[500px]"
              >
                <div className="flex flex-col gap-4 pt-12">
                  <div className="rounded-2xl bg-muted h-64 w-full shadow-lg overflow-hidden relative border border-primary/5">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559525839-b184a4d698c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')] bg-cover bg-center" />
                  </div>
                  <div className="rounded-2xl bg-primary/20 h-40 w-full shadow-lg overflow-hidden relative border border-primary/5">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')] bg-cover bg-center" />
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="rounded-2xl bg-primary/40 h-48 w-full shadow-lg overflow-hidden relative border border-primary/5">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')] bg-cover bg-center" />
                  </div>
                  <div className="rounded-2xl bg-muted h-64 w-full shadow-lg overflow-hidden relative border border-primary/5">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')] bg-cover bg-center" />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="flex flex-col gap-6"
              >
                <h2 className="text-4xl font-bold tracking-tight text-foreground">
                  Brewed to Perfection, <br /> Just for You.
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  At Mockup Caffe, we believe that every cup tells a story. From ethically sourced beans to our meticulously crafted interior, every detail is designed to give you an unparalleled coffee journey. Whether you're here to work, prioritize focus, or simply unwind, our space is yours to enjoy.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 mt-6">
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/10 shadow-sm">
                      <Star className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Premium Quality</h3>
                      <p className="text-sm text-muted-foreground mt-1">Single-origin beans roasted up to standard perfection.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/10 shadow-sm">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Cozy Locations</h3>
                      <p className="text-sm text-muted-foreground mt-1">Book a table seamlessly at any of our beautiful spots.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-primary/10">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[1,2,3,4].map((i) => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-accent bg-muted overflow-hidden">
                          <img 
                            src={`https://i.pravatar.cc/100?img=${i+10}`} 
                            alt="Customer" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="text-sm">
                      <p className="font-semibold text-foreground">Join 2,000+ happy customers</p>
                      <div className="flex items-center text-primary mt-0.5">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
