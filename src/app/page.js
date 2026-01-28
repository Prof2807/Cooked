'use client'; // This MUST be the first line

import { TextInputCard, HeroText, Sidebar } from "@/components/InputCard";
import React, { useState } from 'react';

export default function Page() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [language, setLanguage] = useState('English');

  return (
    <main className="relative min-h-screen bg-black overflow-x-hidden">
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggle={() => setIsSidebarOpen(false)} 
        currentLang={language} 
        setLang={setLanguage} 
      />

      <button 
        onClick={() => setIsSidebarOpen(true)}
        className="fixed top-8 left-8 z-30 p-3 py-4 bg-white/10 rounded-full border border-white/20 hover:scale-110 transition-transform"
      >
        <div className="space-y-1">
          <div className="w-6 h-0.5 bg-white"></div>
          <div className="w-6 h-0.5 bg-white"></div>
          <div className="w-6 h-0.5 bg-white"></div>
        </div>
      </button>

      <div className="pt-20 px-4">
        <HeroText 
          intro="Your taste is raw" 
          midsentence="Let's get it" 
          highlight="Cooked" 
          credits="Aman" 
        />
        
        <TextInputCard 
          PlaceholderText="Paste Spotify Link..." 
          ButtonText="COOK ME" 
          language={language} 
        />
      </div>

    </main>
  );
}