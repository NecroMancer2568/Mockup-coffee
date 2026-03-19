"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, MessageSquare, ThumbsUp, Send, Heart } from "lucide-react";

export default function CommunityPage() {
  const [reviews] = useState([
    {
      id: 1,
      user: "Sarah Jenkins",
      avatar: "https://i.pravatar.cc/150?img=47",
      rating: 5,
      content: "Absolutely love the Mockup Signature Roast! It has become my morning staple. The ambiance here is perfect for studying or catching up with friends.",
      recommends: "Mockup Signature Roast",
      likes: 12,
    },
    {
      id: 2,
      user: "Michael Davis",
      avatar: "https://i.pravatar.cc/150?img=11",
      rating: 4,
      content: "Great coffee and super friendly staff. The Almond Croissants sell out fast though, so get here early!",
      recommends: "Almond Butter Croissant",
      likes: 8,
    },
    {
      id: 3,
      user: "Emily Chen",
      avatar: "https://i.pravatar.cc/150?img=16",
      rating: 5,
      content: "I always book the corner table near the window. Their Cold Brew Reserve is the exact kick I need before a long meeting.",
      recommends: "Cold Brew Reserve",
      likes: 24,
    },
  ]);

  return (
    <div className="flex flex-col flex-1 bg-background pb-20">
      
      {/* Community Header */}
      <section className="bg-primary py-20 px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center p-3 bg-white/20 rounded-2xl mb-6 backdrop-blur-md">
              <MessageSquare className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              The Mockup <span className="italic opacity-90">Community</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
              Read stories from our regulars, share your favorite pairings, and see what the community is raving about today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6 -mt-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-20">
          
          {/* Reviews Grid (2/3 width) */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                Recent Reviews
              </h2>
              <span className="text-sm font-medium bg-accent text-accent-foreground px-3 py-1 rounded-full">
                {reviews.length} Stories
              </span>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {reviews.map((review, i) => (
                <motion.div 
                  key={review.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="bg-white p-6 rounded-3xl border border-muted shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img src={review.avatar} alt={review.user} className="w-12 h-12 rounded-full ring-2 ring-primary/20" />
                    <div>
                      <h3 className="font-semibold text-foreground">{review.user}</h3>
                      <div className="flex text-primary">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className={`w-3.5 h-3.5 ${idx < review.rating ? "fill-current" : "fill-transparent stroke-muted-foreground"}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm italic flex-1">"{review.content}"</p>
                  
                  <div className="mt-6 pt-4 border-t border-muted flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-accent-foreground bg-accent/50 px-2 py-1 rounded-md">
                      <Heart className="w-3.5 h-3.5" /> Recommends {review.recommends}
                    </div>
                    <button className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                      <ThumbsUp className="w-4 h-4" /> {review.likes}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Leave a Comment Form (1/3 width) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-white rounded-3xl border border-muted p-8 shadow-xl shadow-primary/5 flex flex-col"
          >
            <h2 className="text-2xl font-bold text-foreground mb-2">Share Your Voice</h2>
            <p className="text-sm text-muted-foreground mb-8">What did you try today? Leave a review or recommend a drink.</p>
            
            <form className="flex flex-col gap-5 flex-1" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-foreground">Rating</label>
                <div className="flex gap-2 text-muted-foreground">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" className="hover:text-primary transition-colors">
                      <Star className="w-7 h-7 hover:fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-foreground">I Highly Recommend...</label>
                <input 
                  type="text" 
                  placeholder="e.g. Vanilla Bean Latte"
                  className="w-full bg-accent/50 border border-muted rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                <label className="text-sm font-semibold text-foreground">Your Thoughts</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your experience..."
                  className="w-full bg-accent/50 border border-muted rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full flex justify-center items-center gap-2 bg-primary text-primary-foreground py-3.5 rounded-xl font-bold hover:bg-accent-foreground transition-colors mt-2"
              >
                Post Review <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
