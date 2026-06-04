/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ToolGrid from './components/ToolGrid';
import PdfWorkspace from './components/PdfWorkspace';
import Footer from './components/Footer';
import { ToolId } from './types';

export default function App() {
  const [activeToolId, setActiveToolId] = useState<ToolId | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleSelectTool = (id: ToolId | null) => {
    setActiveToolId(id);
    // When switching tools, scroll smoothly to the top of the workspace so they see it
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePopularShortcutSelection = (id: 'merge' | 'split' | 'compress' | 'imagetopdf') => {
    handleSelectTool(id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa]">
      {/* Universal Sticky Site Header */}
      <Header onSelectTool={handleSelectTool} activeToolId={activeToolId} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeToolId === null ? (
          /* Homepage: Show interactive hero banner and robust tools catalog grid */
          <div className="animate-in fade-in duration-300">
            <Hero 
              searchQuery={searchQuery} 
              setSearchQuery={setSearchQuery} 
              onSelectPopular={handlePopularShortcutSelection}
            />
            
            <ToolGrid 
              searchQuery={searchQuery} 
              onSelectTool={handleSelectTool} 
            />
          </div>
        ) : (
          /* Workspace Area: Selected Tool Interactive Workspace containing Sandbox File Uploads */
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <PdfWorkspace 
              toolId={activeToolId} 
              onBack={() => handleSelectTool(null)} 
            />
          </div>
        )}
      </main>

      {/* Corporate Site Footer */}
      <Footer onSelectTool={handleSelectTool} />
    </div>
  );
}
