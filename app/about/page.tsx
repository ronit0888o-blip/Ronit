'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { Target, Users, BookOpen } from 'lucide-react';
import SmartImage from '@/components/SmartImage';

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
            <h2 className="text-3xl font-black tracking-tight mb-6">Why we started this?</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                In 2024, we noticed that while more Indians were investing than ever, many were doing it blindly. They followed &apos;trends&apos; without knowing the &apos;why&apos;.
              </p>
              <p>
                <b>Why it happened?</b> was born with one goal: To translate financial jargon into plain English (and a bit of Hindi) that anyone can understand.
              </p>
              <p>
                We believe that financial literacy is the key to building wealth in India. By breaking down complex news into 300-word logical explainers, we help you make better decisions.
              </p>
            </div>
          </div>
          <div className="md:w-1/2 relative aspect-square w-full max-w-[300px]">
             <div className="absolute inset-0 bg-[#F1F1F1] rounded-full overflow-hidden flex items-center justify-center border-4 border-black/5">
                <span className="text-9xl font-black italic text-black/10 select-none">?</span>
             </div>
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 transform -rotate-12 hover:rotate-0 transition-transform duration-500">
                   <p className="text-xs font-black uppercase tracking-widest text-[#1A1A1A] mb-2">Our Goal</p>
                   <p className="text-2xl font-display font-black leading-tight italic">Financial Freedom <br/>Through Logic.</p>
                </div>
             </div>
          </div>
        </div>

        <section className="mt-24 text-center">
          <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] mb-12">The Entrepreneurs</h2>
          <div className="flex flex-wrap justify-center gap-20">
             <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-gray-100 mb-4 overflow-hidden border-2 border-black/5">
                   <SmartImage src="https://picsum.photos/seed/founder1/200/200" alt="Founder 1" width={96} height={96} className="object-cover" />
                </div>
                <h4 className="font-black text-sm uppercase tracking-tight">Aryan Sharma</h4>
                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mt-1">Tech & Strategy</p>
             </div>
             <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-gray-100 mb-4 overflow-hidden border-2 border-black/5">
                   <SmartImage src="https://picsum.photos/seed/founder2/200/200" alt="Founder 2" width={96} height={96} className="object-cover" />
                </div>
                <h4 className="font-black text-sm uppercase tracking-tight">Priya Iyer</h4>
                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mt-1">Financial Analysis</p>
             </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
