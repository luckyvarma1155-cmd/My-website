import React from 'react';
import { Heart, FileText, Shield, Globe, Github } from 'lucide-react';
import { ToolId } from '../types';

interface FooterProps {
  onSelectTool: (id: ToolId | null) => void;
}

export default function Footer({ onSelectTool }: FooterProps) {
  return (
    <footer id="site-footer" className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-rose-600 flex items-center justify-center font-display font-bold text-white text-base">
                ♥
              </div>
              <span className="font-display font-extrabold text-white text-lg tracking-tight">
                love <span className="text-rose-500">PDF</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Your lightweight web application to merge, split, compress, watermark, protect, and convert PDF papers. Processing operates strictly inside your web sandboxed storage.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs font-semibold text-slate-500">Language:</span>
              <button className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium border border-slate-800 hover:border-slate-700 hover:text-white bg-slate-950 rounded transition-colors cursor-pointer">
                <Globe className="w-3 h-3" />
                English
              </button>
            </div>
          </div>

          {/* Tools Col 1 */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">Organize</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onSelectTool('merge')} className="hover:text-white transition-colors cursor-pointer">
                  Merge PDF
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('split')} className="hover:text-white transition-colors cursor-pointer">
                  Split PDF
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('rotate')} className="hover:text-white transition-colors cursor-pointer">
                  Rotate PDF
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('pagenumber')} className="hover:text-white transition-colors cursor-pointer">
                  Add Page Numbers
                </button>
              </li>
            </ul>
          </div>

          {/* Tools Col 2 */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">Convert & Optimize</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onSelectTool('compress')} className="hover:text-white transition-colors cursor-pointer">
                  Compress PDF
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('imagetopdf')} className="hover:text-white transition-colors cursor-pointer">
                  Convert Image to PDF
                </button>
              </li>
              <li>
                <span className="text-slate-600 cursor-not-allowed" title="Coming soon to client-side">
                  PDF to PowerPoint
                </span>
              </li>
              <li>
                <span className="text-slate-600 cursor-not-allowed" title="Coming soon to client-side">
                  Word to PDF
                </span>
              </li>
            </ul>
          </div>

          {/* Security & Info */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">Security</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onSelectTool('protect')} className="hover:text-white transition-colors cursor-pointer">
                  Protect PDF
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('unlock')} className="hover:text-white transition-colors cursor-pointer">
                  Unlock PDF
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('watermark')} className="hover:text-white transition-colors cursor-pointer">
                  Watermark PDF
                </button>
              </li>
              <li className="flex items-center gap-1.5 text-emerald-500 font-semibold text-[10px]">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                Browser Sandbox
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} love PDF. Your Essential Web-based Applet.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-default">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-default">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-default">Developer API Reference</span>
          </div>
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span>locally using WASM technologies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
