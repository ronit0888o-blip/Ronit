'use client';

import { useParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CommentSection from '@/components/CommentSection';
import { usePost } from '@/hooks/usePost';
import SmartImage from '@/components/SmartImage';
import { motion } from 'motion/react';
import { Share2, Bookmark, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { post, loading } = usePost(slug);

  if (loading && !post) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white font-sans">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-black border-t-transparent"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white font-sans">
        <h1 className="text-2xl font-bold">Post Not Found</h1>
        <Link href="/" className="text-black underline">Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-black selection:text-white">
      <Header />
      
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Link 
          href="/" 
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-black transition-colors"
        >
          <ArrowLeft size={16} /> Back to News
        </Link>

        {/* Header Section */}
        <header className="mb-12">
          <div className="mb-4 flex items-center gap-4">
            <span className="rounded-full bg-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
              {post.category}
            </span>
            <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
              <Clock size={14} /> 2 min read
            </div>
          </div>
          <h1 className="mb-6 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            {post.summary}
          </p>
        </header>

        {/* Post Image */}
        <div className="relative mb-12 aspect-video overflow-hidden rounded-[2rem] shadow-xl">
          <SmartImage 
            src={post.image} 
            alt={post.title} 
            fill 
            className="object-cover"
            priority
          />
        </div>

        {/* Post Actions Bar */}
        <div className="mb-12 flex items-center justify-between border-y border-black/5 py-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold">SS</div>
            <div>
              <p className="text-xs font-bold leading-none">Stockly Simple Team</p>
              <p className="text-[10px] text-gray-400">{post.date}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="p-2 text-gray-400 hover:text-black transition-colors"><Share2 size={18} /></button>
            <button className="p-2 text-gray-400 hover:text-black transition-colors"><Bookmark size={18} /></button>
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-12">
          {/* Section 1: What Happened */}
          <section>
            <h2 className="mb-4 text-2xl font-bold tracking-tight">1. What happened?</h2>
            <p className="text-lg leading-relaxed text-gray-700">
              {post.content.whatHappened}
            </p>
          </section>

          {/* Section 2: Main Reasons */}
          <section>
            <h2 className="mb-4 text-2xl font-bold tracking-tight">2. Why did it happen?</h2>
            <ul className="space-y-4">
              {post.content.reasons.map((reason, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[10px] font-bold">
                    0{idx + 1}
                  </span>
                  <p className="text-lg text-gray-700">{reason}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 3: Detailed explanation for beginners */}
          <section className="rounded-3xl border-2 border-dashed border-gray-200 p-8">
            <h2 className="mb-4 text-xl font-bold tracking-tight">3. What it means for you:</h2>
            <p className="text-lg italic leading-relaxed text-gray-600">
              {post.content.whatItMeans}
            </p>
          </section>

          {/* Section 4: Analogy */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-black p-8 text-white"
          >
            <div className="absolute -top-4 -right-4 h-12 w-12 flex items-center justify-center rounded-full bg-orange-500 text-white shadow-lg">
              ✨
            </div>
            <h2 className="mb-4 text-xl font-bold tracking-tight uppercase">Simple Analogy</h2>
            <p className="text-lg leading-relaxed">
              {post.content.analogy}
            </p>
          </motion.section>

          {/* Section 5: Conclusion */}
          <section className="pb-12 text-center italic text-gray-400">
            <p className="text-lg">&quot;{post.content.conclusion}&quot;</p>
          </section>

          <CommentSection postId={post.slug} />
        </div>
      </article>

      <Footer />
    </div>
  );
}
