import React, { useState } from 'react';
import { 
  createUserWithEmailAndPassword, 
  sendEmailVerification, 
  updateProfile,
  signInWithEmailAndPassword
} from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { getFriendlyErrorMessage } from '../../lib/authErrors';
import { User, Mail, Lock, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface SignUpProps {
  onSuccess?: () => void;
  onSwitchToSignIn: () => void;
}

export function SignUp({ onSwitchToSignIn }: SignUpProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verificationSent, setVerificationSent] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update profile with display name
      await updateProfile(userCredential.user, { displayName });
      
      const actionCodeSettings = {
        url: window.location.origin,
        handleCodeInApp: true,
      };

      // Send verification email
      await sendEmailVerification(userCredential.user, actionCodeSettings);
      
      // Force sign out immediately after creation to prevent unverified session
      await auth.signOut();
      
      setVerificationSent(true);
    } catch (err) {
      setError(getFriendlyErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    setError('');
    try {
      // To resend, we need to sign in again because Firebase requires a current user
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      await sendEmailVerification(userCredential.user, {
        url: window.location.origin,
        handleCodeInApp: true,
      });
      await auth.signOut();
      alert('A new verification email has been sent!');
    } catch (err) {
      setError(getFriendlyErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (verificationSent) {
    return (
      <div className="text-center py-6">
        <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-xl font-serif text-natural-ink-dark mb-3">Verification Sent!</h3>
        <p className="text-sm text-natural-muted mb-8 px-4">
          We've sent a verification link to <span className="font-bold text-natural-ink-dark">{email}</span>. 
          Please click the link in your email to activate your account.
        </p>
        <button 
          onClick={onSwitchToSignIn}
          className="w-full bg-natural-accent text-white py-4 rounded-xl font-bold text-sm shadow-xl shadow-natural-accent/20 hover:bg-natural-accent-hover transition-all mb-4"
        >
          Return to Sign In
        </button>
        <button 
          onClick={handleResend}
          disabled={loading}
          className="text-xs font-bold text-natural-accent hover:underline uppercase tracking-widest disabled:opacity-50"
        >
          {loading ? 'Sending...' : 'Didn\'t receive it? Resend'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSignUp} className="space-y-4">
      <div className="relative">
        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-natural-muted" />
        <input
          type="text"
          placeholder="Full Name"
          required
          className="w-full pl-12 pr-4 py-3 bg-natural-bg border border-natural-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-natural-accent/20 transition-all font-medium"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
      </div>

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

      {error && <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider">{error}</p>}

      <button
        disabled={loading}
        className="w-full bg-natural-accent text-white py-4 rounded-xl font-bold text-sm shadow-xl shadow-natural-accent/20 hover:bg-natural-accent-hover transition-all flex items-center justify-center gap-2"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
      </button>

      <p className="text-center text-xs text-natural-muted font-medium pt-4">
        Already have an account?{' '}
        <button 
          type="button"
          onClick={onSwitchToSignIn}
          className="text-natural-accent font-bold hover:underline"
        >
          Sign In
        </button>
      </p>
    </form>
  );
}
