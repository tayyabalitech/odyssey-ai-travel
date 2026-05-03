import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { collection, query, where, orderBy, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Trash2, MapPin, Calendar, Users, ArrowRight, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function MyTrips({ user, onSelectTrip }: { user: User, onSelectTrip: (trip: any) => void }) {
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTrips = async () => {
    try {
      console.log('Fetching trips for user:', user.uid);
      const q = query(
        collection(db, 'trips'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const tripsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTrips(tripsData);
    } catch (err) {
      console.error('Error fetching trips:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, [user]);

  const handleDelete = async (e: React.MouseEvent, tripId: string) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this trip memory?')) return;
    try {
      console.log('Attempting to delete trip:', tripId);
      await deleteDoc(doc(db, 'trips', tripId));
      setTrips(trips.filter(t => t.id !== tripId));
    } catch (err) {
      console.error('Error deleting trip:', err);
      alert('Failed to delete trip. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <Loader2 className="w-8 h-8 text-natural-accent animate-spin" />
        <p className="text-sm font-medium text-natural-muted uppercase tracking-widest">Retrieving memories...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-serif text-natural-ink-dark mb-3">My Handcrafted Journeys</h2>
        <p className="text-natural-muted font-medium italic">A gallery of your curated explorations and planned escapes.</p>
      </div>

      {trips.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-natural-border">
          <div className="w-16 h-16 bg-natural-highlight rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-8 h-8 text-natural-muted" />
          </div>
          <h3 className="text-xl font-serif text-natural-ink-dark mb-2">No trips planned yet</h3>
          <p className="text-sm text-natural-muted mb-8">Start your first adventure from the Planner tab.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {trips.map((trip) => (
              <motion.div
                key={trip.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-natural-border shadow-sm group hover:shadow-xl hover:shadow-natural-accent/5 transition-all flex flex-col cursor-pointer"
                onClick={() => onSelectTrip(trip)}
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={trip.heroLocal || `https://picsum.photos/seed/${trip.destination}/600/400`} 
                    alt={trip.destination} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button 
                      onClick={(e) => handleDelete(e, trip.id)}
                      className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-red-500 transition-colors border border-white/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4">
                     <span className="px-3 py-1 bg-natural-accent/90 text-white text-[10px] font-bold rounded-full uppercase tracking-wider backdrop-blur-sm">
                       {trip.budget} Mode
                     </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-serif text-natural-ink-dark mb-2 group-hover:text-natural-accent transition-colors line-clamp-1">{trip.title}</h3>
                  <p className="text-xs text-natural-muted line-clamp-2 mb-6 h-8 italic">"{trip.summary}"</p>
                  
                  <div className="grid grid-cols-2 gap-4 mt-auto">
                    <div className="flex items-center gap-2 text-natural-muted">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">{trip.startDate?.split('-').reverse().join('/')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-natural-muted justify-end">
                      <Users className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">{trip.travelers || '1'}</span>
                    </div>
                  </div>
                  
                  <button className="mt-6 w-full py-3 bg-natural-highlight text-natural-accent text-xs font-bold rounded-xl border border-natural-border flex items-center justify-center gap-2 hover:bg-natural-accent hover:text-white transition-all group/btn">
                    Open Trip
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
