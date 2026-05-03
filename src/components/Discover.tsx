import { useState } from 'react';
import { Compass, Sparkles, MapPin, Star, ArrowRight, Play, X, ShieldAlert, LifeBuoy, Thermometer, CloudLightning } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FEATURED_PLACES = [
  {
    id: 1,
    title: "The Golden Temples of Kyoto",
    destination: "Kyoto, Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1470&auto=format&fit=crop",
    rating: 4.9,
    category: "Culture"
  },
  {
    id: 2,
    title: "Azure Waters of Amalfi",
    destination: "Positano, Italy",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1374&auto=format&fit=crop",
    rating: 4.8,
    category: "Coastal"
  },
  {
    id: 3,
    title: "The Swiss Alpenglow",
    destination: "Zermatt, Switzerland",
    image: "https://images.unsplash.com/photo-1506905211532-c1fef274971d?q=80&w=1470&auto=format&fit=crop",
    rating: 5.0,
    category: "Alpine"
  }
];

export function Discover({ onSuggest }: { onSuggest: (dest: string) => void }) {
  const rollTheDice = () => {
    const destinations = ["Machu Picchu, Peru", "Santorini, Greece", "Reykjavik, Iceland", "Siem Reap, Cambodia", "Cairo, Egypt", "Banff, Canada"];
    const random = destinations[Math.floor(Math.random() * destinations.length)];
    onSuggest(random);
  };

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-serif text-natural-ink-dark mb-4">Discover the Unseen</h2>
          <p className="text-natural-muted font-medium italic text-lg">Curated destination spotlights for the modern explorer.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {FEATURED_PLACES.map((place, i) => (
          <motion.div
            key={place.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
            onClick={() => onSuggest(place.destination)}
          >
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden relative mb-4 shadow-xl shadow-black/5 group-hover:shadow-natural-accent/10 transition-all border border-natural-border">
              <img 
                src={place.image} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                alt={place.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[9px] text-white font-bold uppercase tracking-widest border border-white/20 mb-2">
                  {place.category}
                </span>
                <h3 className="text-xl font-serif text-white leading-tight">{place.title}</h3>
              </div>
              <div className="absolute top-6 left-6 flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-natural-accent shadow-lg">
                <Star className="w-3 h-3 fill-current" />
                {place.rating}
              </div>
            </div>
            <div className="pl-2">
              <p className="text-[10px] text-natural-muted font-bold uppercase tracking-[0.2em] mb-1">{place.destination}</p>
              <div className="flex items-center gap-2 text-natural-accent text-xs font-bold group-hover:gap-4 transition-all">
                Explore destination <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 p-8 md:p-12 bg-natural-accent rounded-[3rem] text-white relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-125" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-yellow-300" />
              <span className="text-xs font-bold uppercase tracking-widest">Surprise Feature</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">Ready for a Mystery Journey?</h3>
            <p className="text-white/80 text-lg mb-8 leading-relaxed max-w-md">Let OdysseyAI pick your next perfect destination based on your behavioral travel patterns. Zero stress, full adventure.</p>
            <button 
              onClick={rollTheDice}
              className="px-8 py-4 bg-white text-natural-accent rounded-2xl font-bold hover:bg-natural-highlight transition-all shadow-xl shadow-black/20 flex items-center gap-3 active:scale-95"
            >
              Roll the Dice <Compass className="w-5 h-5" />
            </button>
          </div>
          <div className="mockup-window border bg-black/20 backdrop-blur-xl rounded-[2rem] p-8 hidden lg:block border-white/10">
            <div className="flex flex-col gap-4">
               <div className="flex justify-between items-center bg-white/10 p-4 rounded-xl cursor-not-allowed">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white/20 rounded-lg animate-pulse" />
                   <div>
                     <div className="w-24 h-2 bg-white/40 rounded mb-2" />
                     <div className="w-16 h-1.5 bg-white/20 rounded" />
                   </div>
                 </div>
                 <Play className="w-5 h-5 text-white/40" />
               </div>
               <div className="flex justify-between items-center bg-white/10 p-4 rounded-xl cursor-not-allowed">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white/20 rounded-lg animate-pulse" />
                   <div>
                     <div className="w-20 h-2 bg-white/40 rounded mb-2" />
                     <div className="w-24 h-1.5 bg-white/20 rounded" />
                   </div>
                 </div>
                 <Play className="w-5 h-5 text-white/40" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
