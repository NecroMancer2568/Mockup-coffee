"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, SendHorizontal, Coffee } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1 bg-background pb-24">
      
      {/* Contact Header */}
      <section className="bg-primary/5 py-16 px-6 border-b border-primary/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="bg-primary/10 rounded-full p-4 mb-6">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Get in <span className="text-primary italic">Touch</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Want to partner with us, inquire about bulk orders, or feature Mockup Caffe at your upcoming event? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl font-bold text-foreground mb-8">
              Let's brew something great together.
            </h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-accent flex items-center justify-center border border-muted">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-1">Email Us</h3>
                  <p className="text-muted-foreground text-sm mb-2">For wholesale and corporate sales:</p>
                  <a href="mailto:sales@mockupcaffe.com" className="text-primary font-medium hover:underline">sales@mockupcaffe.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-accent flex items-center justify-center border border-muted">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-1">Call Us</h3>
                  <p className="text-muted-foreground text-sm mb-2">Available Mon-Fri, 9am - 5pm EST</p>
                  <p className="text-primary font-medium">+1 (800) 123-MOCK</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-accent flex items-center justify-center border border-muted">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-1">HQ Address</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Mockup Caffe Roasters<br />
                    123 Coffee Lane, Suite 200<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>
            </div>
            
            {/* Aesthetic Box */}
            <div className="mt-12 bg-primary/5 p-6 rounded-2xl border border-primary/20 flex items-center gap-4">
              <Coffee className="w-10 h-10 text-primary opacity-60" />
              <p className="text-sm font-medium text-foreground italic flex-1">
                "Our dedicated B2B team ensures your office or event has the highest quality artisanal roast delivered fresh, on time."
              </p>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <form 
              className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-primary/5 border border-muted relative overflow-hidden"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] border-l border-b border-primary/10" />
              
              <h3 className="text-2xl font-bold text-foreground mb-8 relative z-10">
                Send a Message
              </h3>
              
              <div className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">First Name</label>
                    <input 
                      type="text" 
                      placeholder="Jane" 
                      className="w-full bg-accent/30 border border-muted rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Doe" 
                      className="w-full bg-accent/30 border border-muted rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Work Email</label>
                  <input 
                    type="email" 
                    placeholder="jane@company.com" 
                    className="w-full bg-accent/30 border border-muted rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Subject</label>
                  <select className="w-full bg-accent/30 border border-muted rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm appearance-none cursor-pointer">
                    <option>Wholesale Inquiry</option>
                    <option>Event Catering</option>
                    <option>Corporate Gifts</option>
                    <option>Other Support</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us how we can help..." 
                    className="w-full bg-accent/30 border border-muted rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm resize-none"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-accent-foreground text-primary-foreground py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md group mt-4"
                >
                  Send Message
                  <SendHorizontal className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
