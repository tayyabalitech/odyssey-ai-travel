import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { collection, addDoc, query, where, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { planTrip, generateDestinationImage } from '../services/geminiService';
import { Loader2, Plus, Plane, Map as MapIcon, Building2, Utensils, Star, Compass, Navigation, DollarSign, Briefcase, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { ReviewSystem } from './ReviewSystem';
import { BookingSystem } from './BookingSystem';

import { MapComponent } from './MapComponent';
import { WeatherForecast } from './WeatherForecast';

export function TripPlanner({ user, activeTripOverride }: { user: User | null, activeTripOverride?: any }) {
  const [loading, setLoading] = useState(false);
  const [destination, setDestination] = useState('');
  const [mode, setMode] = useState<'agency' | 'self'>('agency');
  const [budget, setBudget] = useState('Medium');
  const [trips, setTrips] = useState<any[]>([]);
  const [activeTrip, setActiveTrip] = useState<any>(null);
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    if (activeTripOverride) {
      if (activeTripOverride.isDraft) {
        setDestination(activeTripOverride.destination);
      } else {
        setActiveTrip(activeTripOverride);
        setDestination(activeTripOverride.destination);
        setMode(activeTripOverride.mode || 'agency');
        setBudget(activeTripOverride.budget || 'Medium');
        setStartDate(activeTripOverride.startDate || '');
        setEndDate(activeTripOverride.endDate || '');
      }
    }
  }, [activeTripOverride]);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'trips'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tripsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTrips(tripsData);
      // Auto-set first trip if nothing is active and no override
      if (!activeTrip && !activeTripOverride && tripsData.length > 0) {
        setActiveTrip(tripsData[0]);
      }
    });
    return unsubscribe;
  }, [user, activeTrip, activeTripOverride]);

  const handlePlan = async () => {
    if (!destination.trim()) return;
    if (!startDate || !endDate) {
      alert("Please select both Arrival and Departure dates to generate a precision itinerary.");
      return;
    }
    setLoading(true);
    setHeroImage(null);
    try {
      const plan = await planTrip({
        destination,
        mode,
        preferences: {
          budget,
          interests: ['Nature', 'Culture'],
          transport: mode === 'agency' ? 'Guided Van' : 'Rental Car',
          dates: { start: startDate, end: endDate }
        }
      });
      
      // Generate one high-quality image for the destination
      if (plan.imagery_prompts?.[0]) {
        try {
           const img = await generateDestinationImage(plan.imagery_prompts[0]);
           setHeroImage(img);
        } catch (imgErr) {
           console.warn("Failed to generate image", imgErr);
        }
      }

      const tripData = {
        ...plan,
        userId: user?.uid || 'guest',
        destination,
        mode,
        budget,
        startDate,
        endDate,
        createdAt: serverTimestamp()
      };

      if (user) {
        if (!user.emailVerified) {
          alert('Please verify your email address to save trips to your profile and access precision features.');
          setActiveTrip(tripData); // Still show it but don't save
          return;
        }
        await addDoc(collection(db, 'trips'), {
          ...tripData,
          heroLocal: heroImage
        });
        setActiveTrip(tripData);
      } else {
        setActiveTrip(tripData);
      }
    } catch (e) {
      console.error(e);
      alert('OdysseyAI encountered a scouting error. Please check your connection or try a different destination.');
    } finally {
      setLoading(false);
    }
  };

  const currentTrip = activeTrip || trips[0];

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-6 md:gap-8 pb-20">
      <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-[2.5rem] border border-natural-border shadow-sm">
        <h2 className="text-2xl md:text-3xl font-serif text-natural-ink-dark mb-6">Plan Your Next Adventure</h2>
        <div className="space-y-6">
          {/* Row 1: Destination & Dates */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-2 block">Destination</label>
              <input 
                type="text" 
                placeholder="e.g. Hunza, Bali"
                className="w-full p-3 bg-natural-bg border border-natural-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-natural-accent/20 transition-all shadow-inner"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handlePlan()}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-2 block">Arrival</label>
              <input 
                type="date" 
                min={new Date().toISOString().split('T')[0]}
                className="w-full p-3 bg-natural-bg border border-natural-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-natural-accent/20 transition-all shadow-inner"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-2 block">Departure</label>
              <input 
                type="date" 
                min={startDate || new Date().toISOString().split('T')[0]}
                className="w-full p-3 bg-natural-bg border border-natural-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-natural-accent/20 transition-all shadow-inner"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          {/* Row 2: Mode, Budget, Action */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-2 block">Travel Mode</label>
              <div className="flex bg-natural-bg p-1 rounded-xl border border-natural-border shadow-inner">
                <button 
                  onClick={() => setMode('agency')}
                  className={cn(
                    "flex-1 py-2.5 rounded-lg text-[10px] font-bold transition-all",
                    mode === 'agency' ? "bg-natural-accent text-white shadow-sm" : "text-natural-muted hover:text-natural-accent"
                  )}
                >
                  AGENCY
                </button>
                <button 
                  onClick={() => setMode('self')}
                  className={cn(
                    "flex-1 py-2.5 rounded-lg text-[10px] font-bold transition-all",
                    mode === 'self' ? "bg-natural-accent text-white shadow-sm" : "text-natural-muted hover:text-natural-accent"
                  )}
                >
                  SELF
                </button>
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-2 block">Budget</label>
              <select 
                className="w-full p-3 bg-natural-bg border border-natural-border rounded-xl text-sm focus:outline-none"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              >
                <option>Economy</option>
                <option>Medium</option>
                <option>Luxury</option>
              </select>
            </div>
            <div>
              <button 
                disabled={loading}
                onClick={handlePlan}
                className="w-full h-[48px] bg-natural-accent text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-natural-accent-hover transition-all disabled:opacity-50 shadow-lg shadow-natural-accent/20 uppercase tracking-widest"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Compass className="w-4 h-4" />}
                {loading ? 'Wait...' : 'Plan Trip'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {currentTrip ? (
          <motion.div 
            key={currentTrip.id || 'current'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12"
          >
            {/* Left Column: Vision & Itinerary */}
            <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8">
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-end">
                   <h2 className="text-3xl md:text-5xl font-serif text-natural-ink-dark leading-tight">{currentTrip.title}</h2>
                </div>
                <p className="text-sm md:text-base text-natural-muted leading-relaxed font-medium italic opacity-90">{currentTrip.summary}</p>
              </div>

              {/* AI Generated Images Gallery */}
              <div className="grid grid-cols-1 gap-4">
                 <div className="h-60 md:h-80 lg:h-96 bg-natural-highlight rounded-[2rem] md:rounded-[3rem] border border-natural-border overflow-hidden relative group shadow-sm">
                    <img 
                      src={heroImage || currentTrip.heroLocal || `https://picsum.photos/seed/${currentTrip.destination}/1200/600`} 
                      alt={currentTrip.destination} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-natural-ink-dark/70 to-transparent flex items-bottom p-8 flex-col justify-end">
                       <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest mb-1">Destination Spotlight</span>
                       <h4 className="text-white text-2xl font-serif">{currentTrip.destination}</h4>
                    </div>
                     <div className="absolute top-6 right-6 z-10 transition-transform group-hover:scale-110">
                        {currentTrip.destination && (
                          <a 
                            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(currentTrip.destination + ' travel guide cinematic')}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-natural-accent px-4 py-2 rounded-full flex items-center gap-2 border border-white/20 shadow-xl hover:bg-natural-accent-hover transition-colors"
                          >
                             <Play className="w-3.5 h-3.5 text-white fill-current" />
                             <span className="text-[10px] text-white font-bold uppercase tracking-widest leading-none">Watch Travel Film</span>
                          </a>
                        )}
                    </div>
                 </div>
              </div>

              <div className="space-y-6 mt-4">
                <h3 className="text-xl font-serif text-natural-ink-dark border-b border-natural-border pb-2 flex justify-between items-center">
                   Step-by-Step Itinerary
                   <span className="text-[10px] text-natural-muted font-bold uppercase tracking-widest">Day by Day</span>
                </h3>
                {currentTrip.itinerary?.map((day: any, i: number) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-natural-accent flex items-center justify-center text-[10px] text-white font-bold ring-4 ring-natural-highlight shadow-sm">
                        {i + 1}
                      </div>
                      {i !== currentTrip.itinerary.length - 1 && <div className="w-0.5 h-full bg-natural-border mt-2" />}
                    </div>
                    <div className="flex-1 pb-4">
                      <h4 className="font-bold text-natural-ink-dark group-hover:text-natural-accent transition-colors">{day.day}: {day.activities}</h4>
                      <p className="text-sm text-natural-muted leading-relaxed mt-1">{day.details}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-xl font-serif text-natural-ink-dark mb-4 flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-natural-accent" />
                  Route Insights
                </h3>
                <div className="bg-natural-highlight p-8 rounded-3xl border border-natural-border relative overflow-hidden shadow-inner">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-natural-accent/5 rounded-full -mr-16 -mt-16" />
                   <p className="text-sm text-natural-muted leading-relaxed mb-6 font-medium italic">"{currentTrip.route?.summary || 'OdysseyAI recommends a scenic route through local landmarks to minimize travel fatigue while maximizing views.'}"</p>
                   <div className="flex items-center gap-6 text-[10px] font-bold text-natural-accent uppercase tracking-[0.15em]">
                      <div className="flex items-center gap-2">
                         <span className="w-2 h-2 rounded-full bg-natural-accent" />
                         Departure Hub
                      </div>
                      <div className="flex items-center gap-2">
                         <span className="w-2 h-2 rounded-full border border-natural-accent" />
                         Final Destination
                      </div>
                   </div>
                </div>
              </div>
            </div>

            {/* Right Column: Recommendations / Map */}
            <div className="lg:col-span-5 flex flex-col gap-8 md:gap-10">
              <MapComponent 
                locations={currentTrip.recommendations?.locations || []} 
                destination={currentTrip.destination} 
              />

              <WeatherForecast city={currentTrip.destination} />

              {currentTrip.mode === 'agency' ? (
                <>
                  <div className="flex justify-between items-center px-2">
                    <h3 className="text-xl md:text-2xl font-serif text-natural-ink-dark">Top Rated Agencies</h3>
                    <span className="text-[9px] text-natural-accent font-bold uppercase tracking-widest bg-natural-highlight px-3 py-1 rounded-full border border-natural-border">Live Status</span>
                  </div>
                  <div className="space-y-4">
                    {currentTrip.agencies?.map((agency: any, i: number) => (
                      <div key={i} className="bg-white p-6 rounded-3xl border border-natural-border shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 group">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex gap-4">
                             <div className="w-12 h-12 rounded-2xl bg-natural-highlight flex items-center justify-center font-serif text-natural-accent font-bold text-xl border border-natural-border shadow-sm transition-transform group-hover:rotate-3">
                                {agency.name.charAt(0)}
                             </div>
                             <div>
                                <h4 className="font-bold text-lg text-natural-ink-dark group-hover:text-natural-accent transition-colors">{agency.name}</h4>
                                <p className="text-[10px] text-natural-muted font-bold uppercase tracking-widest mt-0.5">{agency.specialty}</p>
                             </div>
                          </div>
                          <div className="text-right">
                            <span className="text-natural-accent font-serif text-xl font-bold">{agency.rates}</span>
                            <p className="text-[10px] text-natural-muted font-medium">starting from</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-8">
                          {Array.isArray(agency.facilities) ? (
                            agency.facilities.map((f: string, fi: number) => (
                              <span key={fi} className="px-3 py-1 bg-natural-highlight rounded-lg text-[10px] text-natural-muted font-extrabold border border-natural-border/50 uppercase tracking-tighter">{f}</span>
                            ))
                          ) : (
                            <span className="px-3 py-1 bg-natural-highlight rounded-lg text-[10px] text-natural-muted font-extrabold border border-natural-border/50 uppercase tracking-tighter">{agency.facilities || 'Full Service'}</span>
                          )}
                        </div>
                        <BookingSystem 
                          type="agency" 
                          item={agency} 
                          trip={currentTrip} 
                          dates={{ start: startDate || currentTrip.startDate, end: endDate || currentTrip.endDate }} 
                        />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-8">
                    {/* Hotels */}
                    <div>
                      <h3 className="text-2xl font-serif text-natural-ink-dark mb-5 flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-natural-accent" />
                        Handpicked Stays
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentTrip.recommendations?.hotels?.map((hotel: any, i: number) => (
                          <div key={i} className="bg-white rounded-[2rem] overflow-hidden border border-natural-border shadow-sm hover:shadow-xl transition-all flex flex-col group">
                            <div className="h-44 bg-natural-highlight relative overflow-hidden">
                               <img 
                                src={`https://picsum.photos/seed/${hotel.name}/500/300`} 
                                alt={hotel.name} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                                referrerPolicy="no-referrer"
                               />
                               <div className="absolute top-4 right-4 px-2.5 py-1.5 bg-white/95 backdrop-blur-md rounded-xl text-[10px] font-bold text-natural-accent flex items-center gap-1.5 shadow-md ring-1 ring-black/5">
                                 <Star className="w-3.5 h-3.5 fill-current" />
                                 {hotel.rating || '4.9'}
                               </div>
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                              <h4 className="font-bold text-base text-natural-ink-dark mb-2">{hotel.name}</h4>
                              <p className="text-[11px] text-natural-muted flex-1 italic mb-6 leading-relaxed">"{hotel.highlight}"</p>
                              <BookingSystem 
                                type="hotel" 
                                item={hotel} 
                                trip={currentTrip} 
                                dates={{ start: startDate || currentTrip.startDate, end: endDate || currentTrip.endDate }} 
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Restaurants & Places */}
                    <div className="grid grid-cols-1 gap-6">
                       <div className="bg-white p-8 rounded-[2rem] border border-natural-border shadow-sm">
                          <h3 className="text-xl font-serif text-natural-ink-dark mb-6 flex items-center gap-2 border-b border-natural-border pb-3">
                            <Utensils className="w-5 h-5 text-natural-accent" />
                            Gastronomy Guide
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {currentTrip.recommendations?.restaurants?.map((rest: any, i: number) => (
                              <div key={i} className="flex items-center gap-4 p-4 bg-natural-highlight border border-natural-border rounded-2xl group hover:bg-natural-accent transition-all hover:text-white shadow-sm">
                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-natural-accent border border-natural-border shadow-sm group-hover:rotate-12 transition-transform">🥣</div>
                                <div>
                                  <p className="text-xs font-bold text-natural-ink-dark group-hover:text-white transition-colors">{rest.name}</p>
                                  <p className="text-[10px] text-natural-muted font-bold uppercase tracking-widest group-hover:text-white/70 transition-colors">{rest.cuisine || 'Authentic local'}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                       </div>
                       
                       <div className="bg-white p-8 rounded-[2rem] border border-natural-border shadow-sm relative overflow-hidden">
                          <div className="absolute bottom-0 right-0 w-32 h-32 bg-natural-highlight/50 rounded-full -mb-16 -mr-16" />
                          <h3 className="text-xl font-serif text-natural-ink-dark mb-6 flex items-center gap-2 border-b border-natural-border pb-3">
                            <MapIcon className="w-5 h-5 text-natural-accent" />
                            Cultural Landmarks
                          </h3>
                          <div className="flex flex-wrap gap-3 relative">
                            {Array.isArray(currentTrip.recommendations?.locations) && currentTrip.recommendations.locations.map((loc: any, i: number) => (
                              <div key={i} className="flex items-center gap-2 px-5 py-2.5 bg-natural-highlight border border-natural-border rounded-full hover:bg-natural-accent hover:text-white transition-all cursor-pointer shadow-sm active:scale-95 group">
                                <span className="text-[11px] font-bold uppercase tracking-widest">{loc.name || loc}</span>
                                <Plus className="w-3.5 h-3.5 text-natural-accent group-hover:text-white" />
                              </div>
                            ))}
                          </div>
                       </div>
                    </div>
                  </div>
                </>
              )}

              {/* Reviews System */}
              <div className="mt-4 border-t border-natural-border pt-10">
                 <ReviewSystem targetId={currentTrip.destination} targetType="place" user={user} />
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-natural-accent/5 rounded-full blur-3xl" />
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
               className="mb-10 p-16 bg-white rounded-full shadow-2xl shadow-natural-accent/10 border border-natural-border relative"
            >
              <Compass className="w-32 h-32 text-natural-accent" />
            </motion.div>
            <h2 className="text-4xl font-serif text-natural-ink-dark mb-4">Where will you wander?</h2>
            <p className="text-natural-muted text-base max-w-lg font-medium leading-relaxed italic opacity-80">
              "Tell OdysseyAI your destination, and watch as our neural travelers craft an itinerary as unique as your fingerprints."
            </p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
