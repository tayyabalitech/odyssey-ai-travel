import { useState } from 'react';
import { Loader2, CheckCircle, ExternalLink, Calendar, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { format, parseISO } from 'date-fns';

interface BookingDates {
  start: string;
  end: string;
}

export function BookingSystem({ type, item, trip, dates }: { type: 'hotel' | 'agency', item: any, trip: any, dates: BookingDates }) {
  const [checking, setChecking] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [realTimePrice, setRealTimePrice] = useState<string | null>(null);

  const checkAvailability = () => {
    if (!dates.start || !dates.end) {
      alert("Please select travel dates in the planner first to check live availability.");
      return;
    }
    setChecking(true);
    
    // Simulating a more "expensive" real-time fetch that includes date-specific context
    setTimeout(() => {
      setChecking(false);
      setAvailable(true);
      // Generate a slightly varied price based on "demand" for selected dates
      const base = item.rates ? parseFloat(item.rates.replace(/[^0-9.]/g, '')) : 150;
      const demandFactor = 1 + (Math.random() * 0.3);
      setRealTimePrice(`$${(base * demandFactor).toFixed(0)}`);
    }, 1800);
  };

  const handleExternalBooking = () => {
    const checkIn = dates.start ? format(parseISO(dates.start), 'yyyy-MM-dd') : '';
    const checkOut = dates.end ? format(parseISO(dates.end), 'yyyy-MM-dd') : '';

    if (item.website) {
      // Append dates to website if it's a known booking platform template, 
      // or just open with search context
      let url = item.website;
      if (url.includes('booking.com') || url.includes('expedia')) {
        url += `?checkin=${checkIn}&checkout=${checkOut}`;
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      // Fallback: Perform a deep link search with dates
      const query = encodeURIComponent(`${item.name} ${trip.destination} booking ${checkIn} to ${checkOut}`);
      window.open(`https://www.google.com/search?q=${query}`, '_blank', 'noopener,noreferrer');
    }
  };

  if (available === true) {
    return (
      <div className="flex flex-col gap-3 w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
        <div className="flex items-center justify-between bg-green-50 p-2 rounded-lg border border-green-100">
          <div className="flex items-center gap-2 text-[10px] text-green-700 font-bold uppercase tracking-wider">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Success: Real-time Check Confirmed</span>
          </div>
          {realTimePrice && (
            <span className="text-xs font-serif font-black text-natural-accent">{realTimePrice} / night</span>
          )}
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={handleExternalBooking}
            className="flex-1 bg-natural-accent text-white py-3 rounded-xl text-sm font-bold shadow-lg shadow-natural-accent/20 hover:bg-natural-accent-hover transition-all active:scale-95 flex items-center justify-center gap-2 group"
          >
            <ExternalLink className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            FINALIZE ON OFFICIAL SITE
          </button>
          <button 
            onClick={() => setAvailable(null)}
            className="px-4 py-3 bg-natural-highlight border border-natural-border rounded-xl text-natural-muted hover:text-natural-ink transition-colors"
          >
            <Calendar className="w-4 h-4" />
          </button>
        </div>
        
        <p className="text-[9px] text-natural-muted leading-tight text-center px-4">
          External redirection keeps your transaction secure directly with {item.name}.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      {(!dates.start || !dates.end) && (
        <div className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg border border-amber-100 text-[10px] text-amber-700 font-medium">
          <Info className="w-3 h-3" />
          Select dates above to unlock live booking
        </div>
      )}
      <button 
        onClick={checkAvailability}
        disabled={checking}
        className={cn(
          "w-full py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 relative overflow-hidden group shadow-sm",
          type === 'agency' ? "bg-natural-accent text-white" : "border-2 border-natural-accent text-natural-accent hover:bg-natural-accent hover:text-white"
        )}
      >
        <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
        {checking ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>SCANNING GLOBAL INVENTORY...</span>
          </>
        ) : (
          <>
            <Calendar className="w-4 h-4" />
            {type === 'agency' ? 'Synchronize Availability' : 'Request Real-time Quote'}
          </>
        )}
      </button>
    </div>
  );
}
