import { User as FirebaseUser } from 'firebase/auth';
import { Zap } from 'lucide-react';

export function Sidebar({ user, onShowSafety }: { user: FirebaseUser | null; onShowSafety: () => void }) {
  return (
    <aside className="hidden lg:flex w-[320px] bg-white border-r border-natural-border p-6 flex-col gap-6 overflow-y-auto custom-scrollbar">
      <div>
        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-natural-muted mb-3 block">
           Status
        </label>
        <div className="space-y-4">
          <div className="p-3 bg-natural-highlight rounded-xl border border-natural-border">
            <p className="text-xs font-semibold text-natural-ink-dark mb-1">Session</p>
            <p className="text-[11px] text-natural-muted leading-relaxed">
              {user ? `Active: ${user.displayName?.split(' ')[0]}` : 'Sign in to save plans'}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-auto p-5 bg-natural-accent/5 rounded-2xl border border-natural-border relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-natural-accent/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-natural-accent" />
            <h4 className="text-sm font-bold text-natural-ink-dark">Precision Insight</h4>
          </div>
          <p className="text-[11px] text-natural-muted leading-relaxed italic">
            "Planning for high-altitude regions? Ensure you account for acclimatization days in your itinerary for a safer journey."
          </p>
          <button 
            onClick={onShowSafety}
            className="mt-3 text-[10px] font-bold text-natural-accent uppercase tracking-wider hover:underline"
          >
            View safety guide
          </button>
        </div>
      </div>
    </aside>
  );
}
