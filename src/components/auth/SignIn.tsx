import React, { useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  signOut,
  sendEmailVerification
} from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { getFriendlyErrorMessage } from '../../lib/authErrors';
import { Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

interface SignInProps {
  onSuccess: () => void;
  onSwitchToSignUp: () => void;
  onForgotPassword: () => void;
}

export function SignIn({ onSuccess, onSwitchToSignUp, onForgotPassword }: SignInProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [needsVerification, setNeedsVerification] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setNeedsVerification(false);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Verification Guard
      if (!user.emailVerified) {
        setNeedsVerification(true);
        setError('Account unverified. Please check your inbox for the verification link.');
        await signOut(auth); // Immediately sign out if not verified
        return;
      }

      onSuccess();
    } catch (err) {
      setError(getFriendlyErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    try {
      // We need to be signed in to resend, or use a custom backend.
      // Firebase standard requires auth for sendEmailVerification.
      // So we temporarily sign in, send, then sign out.
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      await sendEmailVerification(userCredential.user);
      await signOut(auth);
      setError('A new verification email has been sent. Please check your inbox.');
      setNeedsVerification(false);
    } catch (err) {
      setError(getFriendlyErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSignIn} className="space-y-4">
      <div className="relative">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-natural-muted" />
        <input
          type="email"
          placeholder="Email Address"
          required
          className="w-full pl-12 pr-4 py-3 bg-natural-bg border border-natural-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-natural-accent/20 transition-all font-medium"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-natural-muted" />
        <input
          type="password"
          placeholder="Password"
          required
          className="w-full pl-12 pr-4 py-3 bg-natural-bg border border-natural-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-natural-accent/20 transition-all font-medium"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="text-right">
        <button 
          type="button"
          onClick={onForgotPassword}
          className="text-xs text-natural-muted hover:text-natural-accent font-medium"
        >
          Forgot password?
        </button>
      </div>

      {error && (
        <div className="bg-red-50 p-3 rounded-lg flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
          <div className="flex flex-col gap-2">
            <p className="text-[10px] text-red-600 font-bold uppercase tracking-wider">{error}</p>
            {needsVerification && (
              <button 
                type="button"
                onClick={handleResendVerification}
                className="text-[10px] text-natural-accent font-bold uppercase tracking-widest hover:underline text-left"
              >
                Resend Verification Email
              </button>
            )}
          </div>
        </div>
      )}

      <button
        disabled={loading}
        className="w-full bg-natural-accent text-white py-4 rounded-xl font-bold text-sm shadow-xl shadow-natural-accent/20 hover:bg-natural-accent-hover transition-all flex items-center justify-center gap-2"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign In'}
      </button>

      <p className="text-center text-xs text-natural-muted font-medium pt-4">
        Don't have an account?{' '}
        <button 
          type="button"
          onClick={onSwitchToSignUp}
          className="text-natural-accent font-bold hover:underline"
        >
          Sign Up
        </button>
      </p>
    </form>
  );
}
