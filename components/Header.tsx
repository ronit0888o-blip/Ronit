'use client';

import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { usePosts } from '@/hooks/usePosts';
import { motion, AnimatePresence } from 'motion/react';
import SmartImage from '@/components/SmartImage';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { posts } = usePosts();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: 'Stocks', href: '/' },
    { name: 'Crypto', href: '/' },
    { name: 'About Us', href: '/about' },
  ];

  const searchResults = searchQuery.trim().length > 0 
    ? posts.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.summary.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleResultClick = (slug: string) => {
    setSearchQuery('');
    setIsSearchOpen(false);
    router.push(`/posts/${slug}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white select-none">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2">
            <h1 className="text-2xl font-black tracking-tighter uppercase text-[#1A1A1A]">
              Why it happened?
            </h1>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[11px] font-black uppercase tracking-[0.15em] text-gray-400">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                className={`transition-colors hover:text-black ${pathname === link.href ? 'text-black border-b-2 border-black pb-1' : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div ref={searchRef} className="relative flex items-center">
            <div className="absolute left-3 text-gray-400 z-10">
              <Search size={14} strokeWidth={3} />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              placeholder="Search news..." 
              className="bg-gray-50 pl-9 pr-4 py-2 rounded-full text-[10px] font-bold border border-gray-100 w-32 md:w-64 focus:outline-none focus:ring-1 focus:ring-black/5 transition-all"
            />
            
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-gray-400 hover:text-black transition-colors"
              >
                <X size={12} strokeWidth={3} />
              </button>
            )}

            <AnimatePresence>
              {isSearchOpen && searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-72 md:w-96 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
                >
                  <div className="max-h-[70vh] overflow-y-auto p-2">
                    <p className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-gray-400">
                      Top results ({searchResults.length})
                    </p>
                    {searchResults.map((post) => (
                      <button
                        key={post.id}
                        onClick={() => handleResultClick(post.slug)}
                        className="flex w-full items-center gap-4 rounded-xl p-3 text-left transition-colors hover:bg-gray-50"
                      >
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                          <SmartImage 
                            src={post.image} 
                            alt={post.title} 
                            fill 
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <p className="text-[9px] font-black uppercase tracking-wide text-gray-400">
                            {post.category}
                          </p>
                          <h4 className="line-clamp-2 text-xs font-bold leading-tight">
                            {post.title}
                          </h4>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
              {isSearchOpen && searchQuery.length > 0 && searchResults.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-72 md:w-96 overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-2xl"
                >
                  <p className="text-sm font-medium text-gray-400 italic">No results found for &quot;{searchQuery}&quot;</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <button className="md:hidden p-2 text-gray-600" id="mobile-menu">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
