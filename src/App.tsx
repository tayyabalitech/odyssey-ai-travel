/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { TripPlanner } from './components/TripPlanner';
import { MyTrips } from './components/MyTrips';
import { Discover } from './components/Discover';
import { auth } from './lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, LifeBuoy, Thermometer, CloudLightning } from 'lucide-react';

import { LandingPage } from './components/LandingPage';

export type TabType = 'planner' | 'discover' | 'trips';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('planner');
  const [selectedTrip, setSelectedTrip] = useState<any>(null);
  const [showSafety, setShowSafety] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      
      if (currentUser && !localStorage.getItem(`welcome_${currentUser.uid}`)) {
        alert(`Welcome to OdysseyAI, ${currentUser.displayName || 'Traveler'}! Your journey begins here.`);
        localStorage.setItem(`welcome_${currentUser.uid}`, 'true');
      }
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-natural-bg">
        <div className="text-natural-accent font-serif text-2xl animate-pulse lowercase tracking-widest">preparing your adventure...</div>
      </div>
    );
  }

  const renderContent = () => {
    if (!user) return <LandingPage />;

    switch (activeTab) {
      case 'planner':
        return <TripPlanner user={user} activeTripOverride={selectedTrip} />;
      case 'trips':
        return (
          <MyTrips 
            user={user} 
            onSelectTrip={(trip) => {
              setSelectedTrip(trip);
              setActiveTab('planner');
            }} 
          />
        );
      case 'discover':
        return (
          <Discover 
            onSuggest={(dest) => {
              setSelectedTrip({ destination: dest, isDraft: true });
              setActiveTab('planner');
            }} 
          />
        );
      default:
        return <TripPlanner user={user} activeTripOverride={selectedTrip} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-natural-bg text-natural-ink overflow-hidden">
      <Header user={user} activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex flex-1 overflow-hidden">
        {user ? (
          <>
            <Sidebar user={user} onShowSafety={() => setShowSafety(true)} />
            <section className="flex-1 overflow-y-auto p-4 md:p-8">
              {renderContent()}
            </section>
          </>
        ) : (
          <LandingPage />
        )}
      </main>

      {/* Global Safety Guide Modal */}
      <AnimatePresence>
        {showSafety && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSafety(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="p-8 border-b border-natural-border flex items-center justify-between bg-natural-highlight">
                <div className="flex items-center gap-3 text-left">
                  <div className="p-2 bg-natural-accent rounded-xl text-white">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-natural-ink-dark">Travel Safety Wisdom</h3>
                    <p className="text-[10px] font-bold text-natural-muted uppercase tracking-widest">Guardian Protocol V1.0</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowSafety(false)}
                  className="p-2 hover:bg-natural-bg rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-natural-muted" />
                </button>
              </div>

              <div className="p-8 overflow-y-auto space-y-6 custom-scrollbar text-left">
                <div className="space-y-4">
                   <div className="flex gap-4">
                      <div className="shrink-0 w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
                        <Thermometer className="w-4 h-4 text-red-500" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-natural-ink-dark mb-1">High Altitude Protocol</h4>
                        <p className="text-xs text-natural-muted leading-relaxed italic">Gradual acclimatization is non-negotiable. Spend at least 48 hours at moderate altitude before ascending further.</p>
                      </div>
                   </div>

                   <div className="flex gap-4">
                      <div className="shrink-0 w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                        <LifeBuoy className="w-4 h-4 text-blue-500" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-natural-ink-dark mb-1">Local Intelligence</h4>
                        <p className="text-xs text-natural-muted leading-relaxed italic">Always register your trek with local authorities. Keep offline maps of the region and a physical emergency contact card.</p>
                      </div>
                   </div>

                   <div className="flex gap-4">
                      <div className="shrink-0 w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center">
                        <CloudLightning className="w-4 h-4 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-natural-ink-dark mb-1">Weather Resilience</h4>
                        <p className="text-xs text-natural-muted leading-relaxed italic">Mountain weather shifts in minutes. Always pack high-visibility thermal layers and water-resistant outerwear regardless of forecast.</p>
                      </div>
                   </div>
                </div>

                <div className="p-4 bg-natural-highlight rounded-2xl border border-natural-border">
                  <p className="text-[10px] text-center text-natural-muted font-medium mb-3 uppercase tracking-widest">Global Rescue Status</p>
                  <div className="flex justify-center gap-4">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                       <span className="text-[10px] font-bold text-natural-ink-dark">SOS ACTIVE</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-natural-accent rounded-full animate-pulse" />
                       <span className="text-[10px] font-bold text-natural-ink-dark">SAT-LINK SYNCED</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-natural-bg border-t border-natural-border">
                <button 
                  onClick={() => setShowSafety(false)}
                  className="w-full py-4 bg-natural-accent text-white rounded-xl font-bold text-sm shadow-lg shadow-natural-accent/20 hover:bg-natural-accent-hover transition-all"
                >
                  I Understand My Responsibility
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
