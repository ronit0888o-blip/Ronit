'use client';

import { Post } from '@/lib/posts';

interface TrendingSectionProps {
  posts: Post[];
}

export default function TrendingSection({ posts }: TrendingSectionProps) {
  const trendingItems = [
    "NVIDIA +5.2%",
    "BITCOIN -1.4%",
    "RELIANCE +0.8%",
    "TATA MOTORS +3.1%",
    "ZOMATO +4.2%",
    "APPLE -0.2%"
  ];

  return (
    <div className="bg-black text-white py-2.5 px-4 sm:px-6 lg:px-10 flex items-center gap-8 overflow-hidden select-none" id="trending-ticker">
      <span className="shrink-0 text-[10px] font-black uppercase tracking-[0.2em] bg-white text-black px-2 py-0.5">
        Trending Today
      </span>
      <div className="flex gap-12 text-[11px] font-black whitespace-nowrap overflow-x-auto scrollbar-hide py-1">
        {trendingItems.map((item, idx) => (
          <span key={idx} className="tracking-tight">{item}</span>
        ))}
        {/* Duplicate for visual fill if needed */}
        {trendingItems.map((item, idx) => (
          <span key={`dup-${idx}`} className="hidden md:block tracking-tight">{item}</span>
        ))}
      </div>
    </div>
  );
}
