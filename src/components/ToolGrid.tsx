import React, { useState } from 'react';
import { 
  Combine, 
  Scissors, 
  Minimize2, 
  RotateCw, 
  Stamp, 
  Hash, 
  FileImage, 
  Lock, 
  Unlock,
  ChevronRight,
  TrendingUp,
  LayoutGrid
} from 'lucide-react';
import { Tool, ToolId, PDF_TOOLS, CATEGORY_LABELS } from '../types';

interface ToolGridProps {
  searchQuery: string;
  onSelectTool: (id: ToolId) => void;
}

const IconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Combine: Combine,
  Scissors: Scissors,
  Minimize2: Minimize2,
  RotateCw: RotateCw,
  Stamp: Stamp,
  Hash: Hash,
  FileImage: FileImage,
  Lock: Lock,
  Unlock: Unlock,
};

// Custom gradients or background colors per tool to look highly polished and curated
const ColorMap: { [key in ToolId]: { bg: string, text: string, border: string, iconBg: string, accent: string } } = {
  merge: { 
    bg: 'hover:bg-red-50/50', 
    text: 'text-red-700', 
    border: 'hover:border-red-200', 
    iconBg: 'bg-red-100 text-red-600',
    accent: 'border-red-500'
  },
  split: { 
    bg: 'hover:bg-orange-50/50', 
    text: 'text-orange-700', 
    border: 'hover:border-orange-200', 
    iconBg: 'bg-orange-100 text-orange-600',
    accent: 'border-orange-500'
  },
  compress: { 
    bg: 'hover:bg-emerald-50/50', 
    text: 'text-emerald-700', 
    border: 'hover:border-emerald-200', 
    iconBg: 'bg-emerald-100 text-emerald-600',
    accent: 'border-emerald-500'
  },
  rotate: { 
    bg: 'hover:bg-blue-50/50', 
    text: 'text-blue-700', 
    border: 'hover:border-blue-200', 
    iconBg: 'bg-blue-100 text-blue-600',
    accent: 'border-blue-500'
  },
  watermark: { 
    bg: 'hover:bg-purple-50/50', 
    text: 'text-purple-700', 
    border: 'hover:border-purple-200', 
    iconBg: 'bg-purple-100 text-purple-600',
    accent: 'border-purple-500'
  },
  pagenumber: { 
    bg: 'hover:bg-indigo-50/50', 
    text: 'text-indigo-700', 
    border: 'hover:border-indigo-200', 
    iconBg: 'bg-indigo-100 text-indigo-600',
    accent: 'border-indigo-500'
  },
  imagetopdf: { 
    bg: 'hover:bg-rose-50/50', 
    text: 'text-rose-700', 
    border: 'hover:border-rose-200', 
    iconBg: 'bg-rose-100 text-rose-600',
    accent: 'border-rose-500'
  },
  protect: { 
    bg: 'hover:bg-slate-50/50', 
    text: 'text-slate-700', 
    border: 'hover:border-slate-300', 
    iconBg: 'bg-slate-100 text-slate-700',
    accent: 'border-slate-800'
  },
  unlock: { 
    bg: 'hover:bg-amber-50/50', 
    text: 'text-amber-700', 
    border: 'hover:border-amber-200', 
    iconBg: 'bg-amber-100 text-amber-600',
    accent: 'border-amber-500'
  },
};

export default function ToolGrid({ searchQuery, onSelectTool }: ToolGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filter logic covering both tags, search term, and categories
  const filteredTools = PDF_TOOLS.filter((tool) => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const cleanQuery = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      tool.title.toLowerCase().includes(cleanQuery) || 
      tool.shortDescription.toLowerCase().includes(cleanQuery) || 
      tool.longDescription.toLowerCase().includes(cleanQuery) ||
      tool.category.toLowerCase().includes(cleanQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="toolbox-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Category Tabs bar */}
      <div className="flex flex-col items-center justify-between border-b border-slate-100 pb-5 mb-10 gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <LayoutGrid className="w-5 h-5 text-rose-600" />
          <h2 className="font-display text-2xl font-bold text-slate-800 tracking-tight">
            Our PDF Utility Toolkit
          </h2>
        </div>

        {/* Categories Tab Scroll */}
        <div className="flex overflow-x-auto max-w-full no-scrollbar pb-1 sm:pb-0 gap-1 bg-slate-100/80 p-1 rounded-xl">
          {Object.entries({ all: 'All Tools', ...CATEGORY_LABELS }).map(([key, label]) => {
            if (key === 'all') return null; // avoid duplication if 'all' declared twice
            const isSelected = selectedCategory === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-white text-rose-600 font-bold shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Layout of Tools */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => {
            const Icon = IconMap[tool.iconName] || Combine;
            const style = ColorMap[tool.id];

            return (
              <div
                key={tool.id}
                id={`tool-${tool.id}`}
                onClick={() => onSelectTool(tool.id)}
                className={`group relative bg-white border border-slate-100 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-slate-100/80 cursor-pointer flex flex-col justify-between ${style.bg} ${style.border}`}
              >
                {/* Thick accent bar visible on hover to give tactile response */}
                <span className={`absolute top-0 left-0 w-full h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left border-t-3 rounded-t-2xl ${style.accent}`} />

                <div>
                  {/* Icon and tags line */}
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl transition-transform duration-300 group-hover:scale-105 ${style.iconBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex gap-1.5">
                      {tool.isPopular && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200/50 text-[10px] font-bold text-amber-700 uppercase">
                          <TrendingUp className="w-3 h-3 text-amber-500 animate-bounce" />
                          Popular
                        </span>
                      )}
                      
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-50 border border-slate-200/50 text-[10px] font-medium text-slate-500">
                        {tool.tag}
                      </span>
                    </div>
                  </div>

                  {/* Title and Short description */}
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-rose-600 transition-colors leading-snug">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500 font-sans leading-relaxed">
                    {tool.shortDescription}
                  </p>
                </div>

                {/* Footer action trigger */}
                <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-rose-600 transition-colors">
                  <span>Go to Tool</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty Query results */
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200 max-w-xl mx-auto">
          <p className="font-display text-slate-700 font-semibold text-lg">No tools match your query</p>
          <p className="text-slate-400 text-xs mt-1.5">Retry with a different term or clear your search.</p>
          <button 
            onClick={() => setSelectedCategory('all')} 
            className="mt-4 px-4 py-1.5 bg-rose-600 text-white hover:bg-rose-700 text-xs font-semibold rounded-lg shadow-md cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
