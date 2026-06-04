import React, { useState } from 'react';
import { Menu, X, FileText, Heart, Shield, Settings, HelpCircle, Laptop } from 'lucide-react';
import { ToolId, PDF_TOOLS } from '../types';

interface HeaderProps {
  onSelectTool: (id: ToolId | null) => void;
  activeToolId: ToolId | null;
}

export default function Header({ onSelectTool, activeToolId }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header id="site-header" className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div 
            id="site-logo" 
            className="flex items-center cursor-pointer select-none group"
            onClick={() => {
              onSelectTool(null);
              setMobileMenuOpen(false);
            }}
          >
            {/* High-fidelity SVG logo replicating user icon */}
            <div className="relative w-10 h-10 flex items-center justify-center mr-3 transition-transform duration-300 group-hover:scale-105">
              {/* Outer pink/red heart */}
              <svg viewBox="0 0 100 100" className="w-10 h-10 fill-none">
                <defs>
                  <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#be123c" />
                  </linearGradient>
                </defs>
                <path 
                  d="M12 30c0-10 8-18 18-18a17.9 17.9 0 0115 8c2-3 8-8 15-8 10 0 18 8 18 18 0 16-18 34-31 44a4 4 0 01-4 0C30 64 12 46 12 30z" 
                  stroke="url(#heartGradient)" 
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              
              {/* Overlay PDF Document Sheet */}
              <div className="absolute inset-0 flex items-center justify-center pl-1 pt-1">
                <div className="bg-white rounded border border-rose-100 shadow-sm p-1 flex flex-col items-center justify-center w-5 h-6">
                  <span className="text-[6px] font-bold text-rose-600 leading-none">PDF</span>
                  <div className="flex gap-[1px] mt-[2px]">
                    <span className="w-[2px] h-[2px] rounded-full bg-rose-600"></span>
                    <span className="w-[2px] h-[2px] rounded-full bg-rose-600"></span>
                    <span className="w-[2px] h-[2px] rounded-full bg-rose-600"></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Typography */}
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1">
                <span className="font-display text-xl font-bold text-rose-600 tracking-tight leading-none">
                  love
                </span>
                <span className="font-display text-xl font-extrabold text-slate-800 tracking-tight leading-none">
                  PDF
                </span>
              </div>
              <span className="text-[8px] font-medium tracking-widest text-slate-400 uppercase leading-none mt-1">
                Your Essential PDF Tools
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <div className="relative">
              <button 
                id="all-pdf-tools-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer hover:bg-slate-50 flex items-center gap-1 ${
                  activeToolId ? 'text-rose-600 font-semibold' : 'text-slate-600'
                }`}
              >
                All PDF Tools
                <svg className="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dropdownOpen && (
                <div 
                  id="header-tools-dropdown"
                  className="absolute left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-100 py-3 grid grid-cols-1 gap-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="px-3 pb-2 border-b border-slate-50 mb-1">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quick Select</span>
                  </div>
                  {PDF_TOOLS.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => {
                        onSelectTool(tool.id);
                        setDropdownOpen(false);
                      }}
                      className={`flex items-center gap-3 px-4 py-2 text-left text-sm transition-all hover:bg-rose-50 hover:text-rose-600 cursor-pointer ${
                        activeToolId === tool.id ? 'bg-rose-50 text-rose-600 font-semibold' : 'text-slate-700'
                      }`}
                    >
                      <span className="text-slate-400 group-hover:text-rose-600 leading-none">
                        {tool.title}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button 
              onClick={() => onSelectTool('merge')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-slate-50 cursor-pointer ${
                activeToolId === 'merge' ? 'text-rose-600' : 'text-slate-600'
              }`}
            >
              Merge
            </button>
            <button 
              onClick={() => onSelectTool('split')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-slate-50 cursor-pointer ${
                activeToolId === 'split' ? 'text-rose-600' : 'text-slate-600'
              }`}
            >
              Split
            </button>
            <button 
              onClick={() => onSelectTool('compress')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-slate-50 cursor-pointer ${
                activeToolId === 'compress' ? 'text-rose-600' : 'text-slate-600'
              }`}
            >
              Compress
            </button>
            <button 
              onClick={() => onSelectTool('imagetopdf')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-slate-50 cursor-pointer ${
                activeToolId === 'imagetopdf' ? 'text-rose-600' : 'text-slate-600'
              }`}
            >
              Convert Image
            </button>

            <span className="w-[1px] h-4 bg-slate-200 mx-2"></span>

            <button 
              onClick={() => onSelectTool(null)}
              className="text-slate-500 hover:text-rose-600 p-2 rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
              title="Home"
            >
              <Laptop className="w-4 h-4" />
            </button>
          </nav>

          {/* Right Area Controls */}
          <div className="hidden md:flex items-center space-x-3">
            <button className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-semibold cursor-pointer">
              Login
            </button>
            <button className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm px-4 py-2 rounded-full shadow-md shadow-rose-100 transition-all transform active:scale-95 cursor-pointer">
              Sign Up
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-500 hover:text-slate-600 hover:bg-slate-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-white border-b border-gray-100 py-3 shadow-inner">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <div className="px-3 py-1 text-xs font-bold text-slate-400 uppercase tracking-wider">
              Toolbox
            </div>
            {PDF_TOOLS.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  onSelectTool(tool.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  activeToolId === tool.id ? 'bg-rose-50 text-rose-600' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tool.title}
              </button>
            ))}
            
            <div className="border-t border-slate-100 my-2 pt-2 px-3 flex flex-col gap-2">
              <button className="w-full text-center py-2 text-slate-800 font-semibold border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                Login
              </button>
              <button className="w-full text-center py-2 bg-rose-600 text-white font-semibold rounded-lg hover:bg-rose-700 cursor-pointer">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
