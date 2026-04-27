'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PostCard from '@/components/PostCard';
import TrendingSection from '@/components/TrendingSection';
import NewsletterForm from '@/components/NewsletterForm';
import { posts } from '@/lib/posts';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredPost = posts[0];
  const sidePosts = posts.slice(1, 4);
  const gridPosts = posts.slice(1);

  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A] selection:bg-black selection:text-white">
      <Header />
      <TrendingSection posts={posts} />
      
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main Content Area */}
          <div className="lg:w-[65%]">
            <PostCard post={featuredPost} variant="featured" />
            
            <div className="mt-20">
              <h3 className="text-[10px] font-black uppercase tracking-[0.25em] mb-10 border-l-4 border-black pl-4 flex items-center justify-between text-gray-400">
                <span>Explore Recent Analysis</span>
                <span className="text-[9px] font-normal tracking-normal hidden sm:block">Stockly Simple • Updated Daily</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {gridPosts.map((post) => (
                  <PostCard key={post.id} post={post} variant="grid" />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-[35%] flex flex-col pt-2 lg:border-l lg:border-gray-100 lg:pl-10">
            <h3 className="text-[10px] font-black uppercase tracking-[0.25em] mb-8 border-l-4 border-black pl-4">
              Latest Quick Reads
            </h3>
            <div className="flex flex-col gap-10">
              {sidePosts.map((post, idx) => (
                <div key={post.id}>
                  <PostCard post={post} variant="sidebar" />
                  {idx < sidePosts.length - 1 && (
                    <div className="h-px bg-gray-100 mt-10"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Newsletter Integration */}
            <NewsletterForm />
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
