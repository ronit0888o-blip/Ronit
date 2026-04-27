'use client';

import { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';
import { Send, User as UserIcon, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SmartImage from '@/components/SmartImage';

interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userPhoto: string;
  text: string;
  createdAt: Timestamp;
}

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function CommentSection({ postId }: { postId: string }) {
  const { user, loginWithGoogle } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const q = query(
      collection(db, 'comments'),
      where('postId', '==', postId),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const commentsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as unknown as Comment[];
        setComments(commentsData);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'comments');
      }
    );

    return () => unsubscribe();
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newComment.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'comments'), {
        postId,
        userId: user.uid,
        userName: user.displayName || 'Anonymous',
        userPhoto: user.photoURL || '',
        text: newComment.trim(),
        createdAt: serverTimestamp()
      });
      setNewComment('');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'comments');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-16 border-t border-black/5 pt-12">
      <h3 className="mb-8 text-2xl font-bold tracking-tight">Comments ({comments.length})</h3>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-12">
          <div className="group relative rounded-3xl border-2 border-black p-2 transition-all focus-within:shadow-lg">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="What do you think about this move?"
              className="w-full resize-none border-none bg-transparent p-4 text-lg focus:outline-none focus:ring-0"
              rows={3}
            />
            <div className="flex items-center justify-between border-t border-black/5 p-2">
              <div className="flex items-center gap-2 px-2">
                {user.photoURL ? (
                  <SmartImage 
                    src={user.photoURL} 
                    alt={user.displayName || ''} 
                    width={24}
                    height={24}
                    containerClassName="h-6 w-6 rounded-full" 
                  />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100">
                    <UserIcon size={12} />
                  </div>
                )}
                <span className="text-xs font-bold uppercase tracking-wider">{user.displayName}</span>
              </div>
              <button
                type="submit"
                disabled={!newComment.trim() || isSubmitting}
                className="flex items-center gap-2 rounded-2xl bg-black px-6 py-2 text-sm font-bold text-white transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSubmitting ? 'Posting...' : (
                  <>
                    Post <Send size={14} />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="mb-12 rounded-3xl bg-gray-50 p-8 text-center text-[#1A1A1A]">
          <p className="mb-4 font-medium text-gray-500 underline decoration-gray-300 decoration-2 underline-offset-4 tracking-tight">Join the conversation</p>
          <button
            onClick={loginWithGoogle}
            className="inline-flex items-center gap-3 rounded-2xl bg-black px-8 py-3 text-sm font-bold text-white transition-all hover:shadow-xl active:scale-95"
          >
            <LogIn size={18} /> Sign in with Google to comment
          </button>
        </div>
      )}

      <div className="space-y-8">
        <AnimatePresence initial={false}>
          {comments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group"
            >
              <div className="flex gap-4">
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-2xl bg-gray-100 ring-2 ring-black/5">
                  {comment.userPhoto ? (
                    <SmartImage 
                      src={comment.userPhoto} 
                      alt={comment.userName} 
                      width={40}
                      height={40}
                      className="h-full w-full object-cover" 
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-gray-400">
                      <UserIcon size={20} />
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{comment.userName}</span>
                    <span className="text-[10px] uppercase tracking-tighter text-gray-400">
                      {comment.createdAt?.toDate ? comment.createdAt.toDate().toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      }) : 'Just now'}
                    </span>
                  </div>
                  <p className="text-lg leading-relaxed text-gray-700">{comment.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {comments.length === 0 && (
          <div className="py-12 text-center text-gray-400">
            <p className="text-lg italic tracking-tight">Be the first to share your thoughts!</p>
          </div>
        )}
      </div>
    </div>
  );
}
