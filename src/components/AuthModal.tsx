import { useState } from 'react';
import { 
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import { getFriendlyErrorMessage } from '../lib/authErrors';
import { X } from 'lucide-react';
import { motion } from 'motion/react';
import { SignIn } from './auth/SignIn';
import { SignUp } from './auth/SignUp';
import { ForgotPassword } from './auth/ForgotPassword';

type AuthMode = 'signin' | 'signup' | 'forgot';

export function AuthModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const loginWithGoogle = async () => {
    setLoading(true);
    setError('');
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      onClose();
    } catch (err: any) {
      const msg = getFriendlyErrorMessage(err);
      if (msg) setError(msg);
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
            <h2 className="text-3xl font-serif text-natural-ink-dark">
              {mode === 'signup' ? 'Join OdysseyAI' : mode === 'signin' ? 'Welcome Back' : 'Reset Password'}
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-natural-highlight rounded-full transition-colors">
              <X className="w-5 h-5 text-natural-muted" />
            </button>
          </div>

          <div className="space-y-6">
            {mode === 'signin' && (
              <SignIn 
                onSuccess={onClose} 
                onSwitchToSignUp={() => setMode('signup')} 
                onForgotPassword={() => setMode('forgot')}
              />
            )}
            
            {mode === 'signup' && (
              <SignUp 
                onSwitchToSignIn={() => setMode('signin')} 
              />
            )}

            {mode === 'forgot' && (
              <ForgotPassword 
                onBack={() => setMode('signin')} 
              />
            )}

            {mode !== 'forgot' && (
              <>
                <div className="my-8 flex items-center gap-4 text-natural-muted">
                  <div className="flex-1 h-px bg-natural-border" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">or</span>
                  <div className="flex-1 h-px bg-natural-border" />
                </div>

                {error && <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider mb-4">{error}</p>}

                <button
                  onClick={loginWithGoogle}
                  disabled={loading}
                  className="w-full border-2 border-natural-border py-4 rounded-xl text-natural-ink-dark font-bold text-sm hover:bg-natural-highlight transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                  Continue with Google
                </button>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
