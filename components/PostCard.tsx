'use client';

import Link from 'next/link';
import SmartImage from '@/components/SmartImage';
import { motion } from 'motion/react';
import { Post } from '@/lib/posts';

interface PostCardProps {
  post: Post;
  variant?: 'featured' | 'sidebar' | 'grid';
}

export default function PostCard({ post, variant = 'grid' }: PostCardProps) {
  if (variant === 'featured') {
    return (
      <section className="flex flex-col mb-12">
        <div className="mb-6 text-center lg:text-left">
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 block">
            Featured Analysis
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight text-[#1A1A1A]">
            {post.title} <br />
            <span className="text-gray-200">in simple words.</span>
          </h2>
        </div>

        <div className="bg-gray-50 rounded-[2rem] p-6 md:p-10 border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="relative aspect-video rounded-3xl overflow-hidden mb-2 border-2 border-black/5 shadow-inner">
                <SmartImage 
                  src={post.image} 
                  alt={post.title} 
                  fill 
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-[10px] font-black uppercase text-gray-400 mb-2 tracking-[0.2em]">What Happened</h3>
                <p className="text-xl leading-snug font-bold text-[#1A1A1A]">
                  {post.content.whatHappened}
                </p>
              </div>
              <div>
                <h3 className="text-[10px] font-black uppercase text-gray-400 mb-2 tracking-[0.2em]">The Main Reasons</h3>
                <ul className="space-y-3">
                  {post.content.reasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-blue-500 font-black">•</span>
                      <span className="text-base font-semibold">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hidden md:block">
                <h3 className="text-[10px] font-black uppercase text-gray-400 mb-2 tracking-[0.2em]">The Simple Analogy</h3>
                <p className="text-base italic text-gray-600 font-serif leading-relaxed italic border-l-4 border-gray-200 pl-6">
                  &quot;{post.content.analogy}&quot;
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-8 flex flex-col justify-between shadow-xl shadow-black/5">
              <div>
                <h3 className="text-[10px] font-black uppercase text-gray-400 mb-4 tracking-[0.2em]">What this means for you</h3>
                <p className="text-base font-bold leading-relaxed mb-6">
                  {post.content.whatItMeans}
                </p>
                <div className="h-px bg-gray-100 w-full mb-6"></div>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">
                  Not financial advice • {post.date}
                </p>
              </div>
              <Link 
                href={`/posts/${post.slug}`}
                className="mt-10 w-full bg-black text-white py-5 rounded-xl font-black uppercase tracking-[0.2em] text-xs text-center hover:bg-gray-800 transition-all active:scale-[0.98]"
              >
                Read Full Explainer
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'sidebar') {
    return (
      <Link href={`/posts/${post.slug}`} className="group flex gap-4 py-2">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gray-100">
          <SmartImage 
            src={post.image} 
            alt={post.title} 
            fill 
            className="object-cover transition-transform group-hover:scale-110"
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-[9px] font-black text-gray-400 mb-0.5 uppercase tracking-widest">
            {post.category} • {post.date}
          </p>
          <h4 className="text-sm font-bold group-hover:text-blue-600 transition-colors leading-tight tracking-tight line-clamp-2">
            {post.title}
          </h4>
        </div>
      </Link>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col gap-4 border border-gray-100 rounded-[2rem] p-5 hover:border-gray-300 transition-all hover:shadow-lg hover:shadow-black/5"
    >
      <Link href={`/posts/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden rounded-2xl">
        <SmartImage 
          src={post.image} 
          alt={post.title} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] bg-white text-black px-2 py-0.5 shadow-sm">
            {post.category}
          </span>
        </div>
      </Link>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-bold leading-tight tracking-tight text-[#1A1A1A] group-hover:text-blue-600 transition-colors">
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="text-sm text-gray-500 leading-snug font-medium">
          {post.summary}
        </p>
      </div>
    </motion.div>
  );
}
