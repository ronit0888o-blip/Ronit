'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { Target, Users, BookOpen } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A]">
      <Header />
      
      <main className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.25em] mb-4 block">
            Our Story
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-tight tracking-tight mb-8">
            Making Money Talk <br />
            <span className="text-gray-200 underline decoration-black/10 underline-offset-8 text-4xl md:text-6xl italic">Actually Simple.</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            The stock market isn&apos;t complicated; the way people explain it is. We are here to bridge that gap with 300-word daily explainers.
          </p>
        </motion.div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <div className="flex flex-col gap-4">
            <div className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black shadow-sm">
              <Target size={24} />
            </div>
            <h3 className="text-lg font-black uppercase tracking-tight">The Mission</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              To empower every Indian student and professional to understand financial news without needing an MBA.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black shadow-sm">
              <Users size={24} />
            </div>
            <h3 className="text-lg font-black uppercase tracking-tight">The Team</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Founded by financial journalists and techies who were tired of seeing people lose money due to a lack of basic knowledge.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black shadow-sm">
              <BookOpen size={24} />
            </div>
            <h3 className="text-lg font-black uppercase tracking-tight">The Commitment</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Always free, always simple, and always under 300 words. No complex spreadsheets, just logical reasons.
            </p>
          </div>
        </section>

        <div className="bg-gray-50 rounded-[3rem] p-12 border border-gray-100 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-black tracking-tight mb-6">Why we started Why it happened?</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                In 2024, we noticed that while more Indians were investing than ever, many were doing it blindly. They followed &apos;trends&apos; without knowing the &apos;why&apos;.
              </p>
              <p>
                Why it happened? was born in a small Mumbai cafe with one goal: <b>Translate jargon into logic.</b>
              </p>
            </div>
          </div>
          <div className="md:w-1/2 relative aspect-square w-full max-w-[300px]">
             <div className="absolute inset-0 bg-black rounded-full overflow-hidden flex items-center justify-center text-white text-9xl font-black italic">
                ?
             </div>
             <div className="absolute bottom-4 right-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-100">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]">Est. 2026</p>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
