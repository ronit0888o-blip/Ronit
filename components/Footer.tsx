import Link from 'next/link';
import { Twitter, Instagram, Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white py-12" id="site-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="mb-4 inline-block text-xl font-bold tracking-tight">
              Why it happened?
            </Link>
            <p className="max-w-xs text-sm text-gray-500">
              Making financial news easy to understand for everyone. No complex jargon, just simple logic.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A]">Categories</h4>
            <ul className="flex flex-col gap-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              <li><Link href="/" className="hover:text-black">Stocks</Link></li>
              <li><Link href="/" className="hover:text-black">Crypto</Link></li>
              <li><Link href="/about" className="hover:text-black">About Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-black">Connect</h4>
            <div className="flex gap-4 text-gray-400">
              <Link href="/" className="hover:text-black transition-colors"><Twitter size={20} /></Link>
              <Link href="/" className="hover:text-black transition-colors"><Instagram size={20} /></Link>
              <Link href="/" className="hover:text-black transition-colors"><Github size={20} /></Link>
              <Link href="/" className="hover:text-black transition-colors"><Mail size={20} /></Link>
            </div>
          </div>
        </div>
        
        <div className="mt-12 border-t border-black/5 pt-8 text-center text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Why it happened? Made with ❤️ for beginners.</p>
          <p className="mt-2 italic">Disclaimer: Not financial advice. Just education.</p>
        </div>
      </div>
    </footer>
  );
}
