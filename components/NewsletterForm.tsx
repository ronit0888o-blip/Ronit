'use client';

import { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      await addDoc(collection(db, 'subscribers'), {
        email,
        subscribedAt: serverTimestamp(),
      });
      setStatus('success');
      setEmail('');
      setMessage("You're in! Welcome to the family.");
    } catch (error) {
      console.error('Subscription error:', error);
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-[#1A1A1A] text-white p-10 rounded-[2.5rem] text-center">
        <div className="flex justify-center mb-4">
          <CheckCircle2 size={48} className="text-green-400" />
        </div>
        <h4 className="text-xl font-black uppercase tracking-[0.1em] mb-2">Subscribed!</h4>
        <p className="text-sm text-gray-400">{message}</p>
      </div>
    );
  }

  return (
    <div className="bg-[#1A1A1A] text-white p-10 rounded-[2.5rem] shadow-2xl shadow-black/20">
      <h4 className="text-base font-black uppercase tracking-[0.2em] mb-3 italic">Join 50k Beginners</h4>
      <p className="text-xs text-gray-400 font-bold leading-relaxed mb-8 uppercase tracking-wide">
        Simple stock explainers delivered to your inbox every morning.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address" 
          required
          className="bg-gray-800 border-none rounded-2xl px-5 py-4 text-xs font-bold w-full outline-none focus:ring-1 focus:ring-gray-400 transition-all text-white" 
        />
        <button 
          type="submit"
          disabled={status === 'loading'}
          className="w-full bg-white text-black font-black py-4 rounded-2xl text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:scale-100"
        >
          {status === 'loading' ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <>Subscribe Now <ArrowRight size={16} strokeWidth={3} /></>
          )}
        </button>
        {status === 'error' && (
          <p className="mt-2 text-[10px] text-red-400 font-bold uppercase text-center">{message}</p>
        )}
      </form>
    </div>
  );
}
