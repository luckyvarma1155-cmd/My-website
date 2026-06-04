import React from 'react';
import { Search, Sparkles, CheckCircle2, Award, Zap } from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectPopular: (id: 'merge' | 'split' | 'compress' | 'imagetopdf') => void;
}

export default function Hero({ searchQuery, setSearchQuery, onSelectPopular }: HeroProps) {
  return (
    <div id="homepage-hero" className="relative overflow-hidden bg-gradient-to-b from-rose-50/60 via-white to-white py-16 md:py-24">
      {/* Background architectural details to avoid "tech-larping" or "ai-slop" logs, just soft circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-10 right-10 w-72 h-72 bg-amber-50/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Quality Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-100/80 rounded-full text-xs font-semibold text-rose-600 mb-6 cursor-default">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>100% Secure Client-Side Processing</span>
        </div>

        {/* Headings */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
          Every tool you need to <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-rose-700">
            edit & manage PDFs
          </span>{' '}
          in one place
        </h1>
        
        {/* Under-headline tagline */}
        <p className="mt-4 text-base sm:text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-sans leading-relaxed">
          Free, open-source, and lightning-fast. All file manipulations happen right inside your browser—no file uploads to server queues, complete privacy guaranteed!
        </p>

        {/* Search Input Box */}
        <div className="mt-10 max-w-xl mx-auto">
          <div className="relative rounded-2xl shadow-xl shadow-slate-100 border border-slate-200/80 bg-white p-1.5 flex items-center transition-all focus-within:ring-4 focus-within:ring-rose-50 focus-within:border-rose-500">
            <div className="flex items-center pl-3 flex-1">
              <Search className="w-5 h-5 text-slate-400 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools... (e.g., merge, compress, protect)"
                className="w-full text-slate-700 placeholder-slate-400 bg-transparent py-2 px-1 text-sm sm:text-base border-none focus:outline-none focus:ring-0"
              />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="px-2.5 py-1 text-xs text-slate-400 hover:text-slate-600 mr-2 font-medium bg-slate-50 rounded"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Popular Shortcuts */}
        <div className="mt-6 flex flex-wrap justify-center items-center gap-2.5 text-xs text-slate-400">
          <span className="font-medium text-slate-500">Popular:</span>
          <button 
            onClick={() => onSelectPopular('merge')}
            className="px-3 py-1 rounded-full bg-white border border-slate-200/60 hover:border-rose-300 hover:text-rose-600 transition-all font-semibold shadow-sm cursor-pointer"
          >
            Merge PDF
          </button>
          <button 
            onClick={() => onSelectPopular('compress')}
            className="px-3 py-1 rounded-full bg-white border border-slate-200/60 hover:border-rose-300 hover:text-rose-600 transition-all font-semibold shadow-sm cursor-pointer"
          >
            Compress PDF
          </button>
          <button 
            onClick={() => onSelectPopular('split')}
            className="px-3 py-1 rounded-full bg-white border border-slate-200/60 hover:border-rose-300 hover:text-rose-600 transition-all font-semibold shadow-sm cursor-pointer"
          >
            Split ranges
          </button>
          <button 
            onClick={() => onSelectPopular('imagetopdf')}
            className="px-3 py-1 rounded-full bg-white border border-slate-200/60 hover:border-rose-300 hover:text-rose-600 transition-all font-semibold shadow-sm cursor-pointer"
          >
            Images to PDF
          </button>
        </div>

        {/* Core Value Propps */}
        <div className="mt-12 pt-8 border-t border-slate-100 max-w-3xl mx-auto grid grid-cols-3 gap-4 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-slate-800">100% Client-Side</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Files never upload to foreign servers</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2.5">
            <Zap className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-slate-800">Zero Wait Queues</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Instant browser page-rendering & merging</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2.5">
            <Award className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-slate-800">No Limitations</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Completely unlimited files, size & page counts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
