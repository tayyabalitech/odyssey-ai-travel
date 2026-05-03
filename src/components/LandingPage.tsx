import { useState } from 'react';
import { Map, Compass, ShieldCheck, Globe, Star, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { AuthModal } from './AuthModal';

export function LandingPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover opacity-20"
            alt="Travel inspiration"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-natural-accent/10 rounded-full text-natural-accent text-xs font-bold uppercase tracking-widest mb-6">
              <Globe className="w-3 h-3" />
              Revolutionizing Travel Planning
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-natural-ink-dark mb-6 leading-tight">
              Craft Your Perfect Journey with AI
            </h1>
            <p className="text-lg md:text-xl text-natural-muted mb-10 max-w-2xl mx-auto font-medium">
              OdysseyAI uses neural scouting to find hidden gems, real-time availability, and curated itineraries tailored strictly to your taste.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="w-full sm:w-auto px-8 py-4 bg-natural-accent text-white rounded-2xl font-bold text-lg shadow-xl shadow-natural-accent/30 hover:scale-105 transition-all flex items-center justify-center gap-2 group"
              >
                Get Started for Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs text-natural-muted font-medium italic">Join 10,000+ travelers worldwide</p>
            </div>
          </motion.div>
        </div>
      </section>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

      {/* Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif text-natural-ink-dark mb-4">Why choose OdysseyAI?</h2>
          <div className="w-12 h-1 bg-natural-accent mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center p-8 bg-natural-highlight rounded-[2.5rem] border border-natural-border shadow-sm">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-natural-accent">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-natural-ink-dark mb-3">Precision Scouting</h3>
            <p className="text-sm text-natural-muted leading-relaxed">Our AI scouts real-time data to find the best spots, not just generic tourist traps.</p>
          </div>

          <div className="flex flex-col items-center text-center p-8 bg-natural-highlight rounded-[2.5rem] border border-natural-border shadow-sm">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-natural-accent">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-natural-ink-dark mb-3">Direct Bookings</h3>
            <p className="text-sm text-natural-muted leading-relaxed">No middleman markup. We verify availability and connect you directly with official partners.</p>
          </div>

          <div className="flex flex-col items-center text-center p-8 bg-natural-highlight rounded-[2.5rem] border border-natural-border shadow-sm">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-natural-accent">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-natural-ink-dark mb-3">Live Itineraries</h3>
            <p className="text-sm text-natural-muted leading-relaxed">Context-aware planning that adjusts for season, weather, and current local events.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
