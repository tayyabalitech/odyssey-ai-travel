import { useState } from 'react';
import { User, updateProfile } from 'firebase/auth';
import { X, User as UserIcon, Loader2, Check } from 'lucide-react';
import { motion } from 'motion/react';

export function ProfileModal({ user, isOpen, onClose }: { user: User, isOpen: boolean, onClose: () => void }) {
  const [displayName, setDisplayName] = useState(user.displayName || '');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await updateProfile(user, { displayName });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2000);
    } catch (err: any) {
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-natural-ink-dark/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-natural-border"
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-serif text-natural-ink-dark">Your Profile</h2>
            <button onClick={onClose} className="p-2 hover:bg-natural-highlight rounded-full transition-colors">
              <X className="w-5 h-5 text-natural-muted" />
            </button>
          </div>

          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 bg-natural-highlight rounded-full flex items-center justify-center border-2 border-natural-border mb-4 overflow-hidden">
              {user.photoURL ? (
                <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <UserIcon className="w-8 h-8 text-natural-muted" />
              )}
            </div>
            <p className="text-sm font-medium text-natural-ink-dark">{user.email}</p>
            {!user.emailVerified && (
              <p className="text-[10px] font-bold text-natural-accent uppercase tracking-widest mt-1">Email Not Verified</p>
            )}
          </div>

          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="relative">
              <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-2 block">Display Name</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-natural-muted" />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full pl-12 pr-4 py-3 bg-natural-bg border border-natural-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-natural-accent/20 transition-all font-medium"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>
            </div>

            {error && <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider">{error}</p>}

            <button
              disabled={loading || success}
              className={`w-full py-4 rounded-xl font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2 ${
                success 
                  ? 'bg-green-500 text-white shadow-green-500/20' 
                  : 'bg-natural-accent text-white shadow-natural-accent/20 hover:bg-natural-accent-hover'
              }`}
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : success ? (
                <>
                  <Check className="w-5 h-5" />
                  Profile Updated
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
