import React, { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { getFriendlyErrorMessage } from '../../lib/authErrors';
import { Mail, Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const actionCodeSettings = {
      url: window.location.origin,
      handleCodeInApp: true,
    };

    try {
      await sendPasswordResetEmail(auth, email, actionCodeSettings);
      setSent(true);
    } catch (err) {
      // Don't leak exists status, but still log for dev
      console.error(err);
      setSent(true); // Always show success message for security per user request
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="text-center py-6">
        <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-xl font-serif text-natural-ink-dark mb-3">Check Your Email</h3>
        <p className="text-sm text-natural-muted mb-8 px-4">
          If an account exists with this email, a reset link has been sent to <span className="font-bold text-natural-ink-dark">{email}</span>.
        </p>
        <button 
          onClick={onBack}
          className="flex items-center justify-center gap-2 text-natural-accent font-bold text-sm hover:underline mx-auto"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Sign In
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleReset} className="space-y-4">
      <div className="p-4 bg-natural-highlight rounded-xl border border-natural-border mb-4">
        <p className="text-xs text-natural-muted leading-relaxed">
          Enter your email address and we'll send you a link to reset your password.
        </p>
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

      {error && <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider">{error}</p>}

      <button
        disabled={loading}
        className="w-full bg-natural-accent text-white py-4 rounded-xl font-bold text-sm shadow-xl shadow-natural-accent/20 hover:bg-natural-accent-hover transition-all flex items-center justify-center gap-2"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Reset Link'}
      </button>

      <button 
        type="button"
        onClick={onBack}
        className="w-full flex items-center justify-center gap-2 text-natural-muted font-bold text-xs hover:text-natural-ink-dark transition-colors pt-2"
      >
        <ArrowLeft className="w-3 h-3" /> Back to Sign In
      </button>
    </form>
  );
}
