import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { collection, addDoc, query, where, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { Star, MessageSquare, Send, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: any;
}

export function ReviewSystem({ targetId, targetType, user }: { targetId: string, targetType: string, user: User | null }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const q = query(
      collection(db, 'reviews'),
      where('targetId', '==', targetId),
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setReviews(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review)));
    });
    return unsubscribe;
  }, [targetId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !comment.trim()) return;
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'reviews'), {
        userId: user.uid,
        userName: user.displayName || 'Anonymous Explorer',
        targetId,
        targetType,
        rating,
        comment,
        createdAt: serverTimestamp()
      });
      setComment('');
      setRating(5);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-serif text-natural-ink-dark flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-natural-accent" />
          Community Reviews
        </h3>
        <div className="flex items-center gap-1 px-3 py-1 bg-natural-accent text-white rounded-full text-xs font-bold ring-4 ring-natural-highlight">
          <Star className="w-3 h-3 fill-current" />
          {avgRating} ({reviews.length})
        </div>
      </div>

      {user ? (
        <form onSubmit={handleSubmit} className="bg-natural-highlight p-5 rounded-2xl border border-natural-border shadow-inner">
          <div className="flex items-center gap-2 mb-4">
            <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Your Rating:</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={cn(
                    "p-1 transition-transform active:scale-125",
                    star <= rating ? "text-yellow-500" : "text-neutral-300"
                  )}
                >
                  <Star className={cn("w-5 h-5", star <= rating && "fill-current")} />
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              className="w-full p-4 bg-white border border-natural-border rounded-xl text-sm min-h-[100px] focus:outline-none focus:ring-2 focus:ring-natural-accent/10 transition-all resize-none"
            />
            <button
              disabled={submitting || !comment.trim()}
              className="absolute bottom-3 right-3 p-2 bg-natural-accent text-white rounded-lg hover:bg-natural-accent-hover transition-colors disabled:opacity-50 shadow-sm"
            >
              {submitting ? <Send className="w-4 h-4 animate-pulse" /> : <Send className="w-4 h-4" />}
            </button>
          </div>
        </form>
      ) : (
        <div className="p-6 bg-natural-highlight/50 border border-dashed border-natural-border rounded-2xl text-center">
          <p className="text-xs text-natural-muted font-medium italic">Please sign in to share your review.</p>
        </div>
      )}

      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence initial={false}>
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-4 rounded-xl border border-natural-border shadow-sm group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-natural-highlight flex items-center justify-center border border-natural-border">
                    <UserIcon className="w-3 h-3 text-natural-muted" />
                  </div>
                  <span className="text-[11px] font-bold text-natural-ink-dark">{review.userName}</span>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={cn("w-3 h-3", i < review.rating ? "text-yellow-500 fill-current" : "text-neutral-200")} />
                  ))}
                </div>
              </div>
              <p className="text-xs text-natural-muted leading-relaxed group-hover:text-natural-ink transition-colors italic">"{review.comment}"</p>
              <p className="text-[9px] text-natural-muted/50 mt-2 font-bold uppercase tracking-widest">
                {review.createdAt?.toDate().toLocaleDateString()}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {reviews.length === 0 && (
          <div className="py-12 flex flex-col items-center gap-3 opacity-30 grayscale">
            <MessageSquare className="w-8 h-8" />
            <p className="text-xs font-serif">Be the first to leave a review</p>
          </div>
        )}
      </div>
    </div>
  );
}
