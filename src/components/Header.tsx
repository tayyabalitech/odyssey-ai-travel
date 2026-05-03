import { useState } from 'react';
import { User, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Map, Search, User as UserIcon, LogOut, Settings, X } from 'lucide-react';
import { AuthModal } from './AuthModal';
import { ProfileModal } from './ProfileModal';
import { TabType } from '../App';

interface HeaderProps {
  user: User | null;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function Header({ user, activeTab, onTabChange }: HeaderProps) {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      <header className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4 bg-white border-b border-natural-border shadow-sm z-10">
        <div className="flex items-center gap-2 md:gap-3">
          <button 
            onClick={() => onTabChange('planner')}
            className="flex items-center gap-2 md:gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 bg-natural-accent rounded-lg md:rounded-xl flex items-center justify-center shadow-md shadow-natural-accent/20">
              <Map className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <span className="text-lg md:text-2xl font-semibold tracking-tight text-natural-ink-dark">OdysseyAI</span>
          </button>
        </div>

        <nav className="hidden lg:flex gap-8 text-sm font-medium text-natural-muted">
          {[
            { id: 'planner', label: 'Planner' },
            { id: 'discover', label: 'Discover' },
            { id: 'trips', label: 'My Trips' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id as TabType)}
              className={`pb-1 transition-all ${
                activeTab === tab.id 
                  ? 'text-natural-accent border-b-2 border-natural-accent' 
                  : 'hover:text-natural-accent border-b-2 border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <div className={`relative flex items-center transition-all ${isSearchOpen ? 'w-48 md:w-64' : 'w-10'}`}>
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`p-2 rounded-full hover:bg-natural-highlight text-natural-muted transition-colors ${isSearchOpen ? 'absolute left-0 z-10' : ''}`}
            >
              <Search className="w-5 h-5" />
            </button>
            {isSearchOpen && (
              <input 
                autoFocus
                type="text"
                placeholder="Search destinations..."
                className="w-full pl-10 pr-10 py-2 bg-natural-bg border border-natural-border rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-natural-accent/20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => !searchQuery && setIsSearchOpen(false)}
              />
            )}
            {isSearchOpen && searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-natural-muted hover:text-natural-accent"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
          
          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-semibold text-natural-ink-dark leading-tight">{user.displayName || user.email?.split('@')[0]}</p>
                <div className="flex gap-2 justify-end">
                  <button 
                    onClick={() => setIsProfileOpen(true)}
                    className="text-[10px] text-natural-muted hover:text-natural-accent transition-colors uppercase tracking-widest font-bold flex items-center gap-1"
                  >
                    Profile
                  </button>
                  <button 
                    onClick={() => signOut(auth)}
                    className="text-[10px] text-natural-muted hover:text-red-500 transition-colors uppercase tracking-widest font-bold"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
              <button 
                onClick={() => setIsProfileOpen(true)}
                className="transition-transform hover:scale-105"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-8 h-8 rounded-full border border-natural-border" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-natural-highlight flex items-center justify-center border border-natural-border">
                    <UserIcon className="w-4 h-4 text-natural-muted" />
                  </div>
                )}
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="px-4 py-2 bg-natural-accent text-white text-sm font-medium rounded-lg hover:bg-natural-accent-hover transition-all shadow-sm"
            >
              Sign In
            </button>
          )}
        </div>
      </header>
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      {user && (
        <ProfileModal 
          user={user} 
          isOpen={isProfileOpen} 
          onClose={() => setIsProfileOpen(false)} 
        />
      )}
    </>
  );
}
