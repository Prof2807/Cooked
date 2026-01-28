'use client';

import React, { useState, useEffect } from 'react';

// --- Sidebar Component ---
export const Sidebar = ({ isOpen, toggle, currentLang, setLang }) => {
    const languages = ["English", "Hinglish" , "Hindi", "Spanish", "French", "Punjabi", "German"];

    return (
        <>
            {/* Dark Overlay */}
            <div 
                className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
                onClick={toggle}
            />
            
            {/* Sidebar Panel */}
            <div className={`fixed top-0 left-0 h-full w-72 bg-[#0a0a0a] border-r border-white/10 z-50 transform transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-8">
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-white font-mono font-bold text-xl uppercase tracking-tighter">Settings</h2>
                        <button onClick={toggle} className="text-white/40 hover:text-white">✕</button>
                    </div>
                    
                    <label className="text-white/40 font-mono text-[10px] uppercase tracking-widest mb-4 block">Roast Language</label>
                    <div className="flex flex-col gap-2">
                        {languages.map((lang) => (
                            <button
                                key={lang}
                                onClick={() => { setLang(lang); toggle(); }}
                                className={`text-left px-4 py-3 rounded-xl font-mono text-sm transition-all ${currentLang === lang ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)]' : 'text-white/60 hover:bg-white/5'}`}
                            >
                                {lang}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

// --- Typewriter Component ---
const Typewriter = ({ text }) => {
    const [displayedText, setDisplayedText] = useState('');
    useEffect(() => {
        setDisplayedText('');
        let i = 0;
        const timer = setInterval(() => {
            setDisplayedText((prev) => prev + text.charAt(i));
            i++;
            if (i >= text.length) clearInterval(timer);
        }, 25);
        return () => clearInterval(timer);
    }, [text]);
    return <span>{displayedText}</span>;
};

// --- Hero Text Component ---
export const HeroText = ({ intro, highlight, midsentence, credits }) => {
    return (
        <div className="text-center py-12 flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-extrabold font-mono tracking-widest text-white/60 uppercase">{intro}</h2>
            <p className="my-2 text-2xl italic text-white/40 font-mono">{midsentence}</p>
            <div className="relative inline-block">
                <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-none">
                    <span className="bg-cover bg-clip-text text-transparent inline-block pb-2" style={{ backgroundImage: `url('Fire.jpeg')`, backgroundPosition: '50% 90%', WebkitBackgroundClip: 'text' }}>
                        {highlight}
                    </span>
                </h1>
                <span className="absolute -bottom-4 right-0 text-xl italic text-white/40 font-mono whitespace-nowrap">— {credits}</span>
            </div>
        </div>
    );
};

// --- Input Card Component ---
export const TextInputCard = ({ language }) => {
    const [inputValue, setInputValue] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [roast, setRoast] = useState('');

    const handleCook = async () => {
        const spotifyRegex = /open\.spotify\.com\/playlist\/[a-zA-Z0-9]+/;
        const appleRegex = /music\.apple\.com\/[a-z]{2}\/playlist\//;

        if (!inputValue) { setError("Drop the link first, genius."); return; }
        if (spotifyRegex.test(inputValue) || appleRegex.test(inputValue)) {
            setError('');
            setRoast('');
            setIsLoading(true);
            try {
                const response = await fetch('/api/cook', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ playlistUrl: inputValue, language: language }),
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.error || "Failed to cook");
                setRoast(data.roast);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        } else {
            setError("That's not a playlist link, you absolute donut.");
        }
    };

    return (
        <div className="flex flex-col items-center w-full px-4 min-h-5">
            <div className="relative group max-w-2xl mx-auto mt-10 w-full">
                {error && <p className="absolute -top-8 left-6 text-red-500 font-mono text-xs uppercase animate-bounce">{error}</p>}
                <div className={`absolute -inset-px rounded-full bg-linear-to-r from-blue-600 to-purple-600 opacity-0 transition-opacity duration-300 ${error ? 'from-red-600 to-red-900 opacity-100' : 'group-focus-within:opacity-100'}`} />
                <div className="relative z-10 flex items-center bg-[#121212] pl-6 rounded-full border border-white/10 backdrop-blur-md">
                    <input 
                        type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} 
                        placeholder={`Paste link (Roasting in ${language})...`}
                        className="grow bg-transparent outline-none text-lg text-white placeholder:text-gray-500 w-full" 
                    />
                    <button onClick={handleCook} disabled={isLoading} className="px-4 whitespace-nowrap py-2.5 m-1.5 ml-2 bg-linear-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full hover:scale-105 active:scale-95 transition-all disabled:opacity-50">
                        {isLoading ? "Cooking..." : "COOK ME"}
                    </button>
                </div>
            </div>

            {roast && (
                <div className="mt-12 max-w-2xl p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl animate-in fade-in zoom-in duration-500">
                    <h3 className="text-red-500 font-mono text-xs uppercase tracking-[0.3em] mb-4">The Verdict ({language})</h3>
                    <p className="text-white text-xl md:text-2xl font-medium leading-relaxed italic font-serif">"<Typewriter text={roast} />"</p>
                </div>
            )}
        </div>
    );
};

// --- Main Page Wrapper ---
export default function CookedApp() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [language, setLanguage] = useState('English');

    return (
        <main className="min-h-screen bg-black text-white relative overflow-x-hidden">
            {/* Sidebar Toggle */}
            <button 
                onClick={() => setSidebarOpen(true)}
                className="fixed top-8 left-8 z-30 group p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all"
            >
                <div className="w-5 h-0.5 bg-white mb-1 group-hover:w-6 transition-all" />
                <div className="w-6 h-0.5 bg-white mb-1" />
                <div className="w-4 h-0.5 bg-white group-hover:w-6 transition-all" />
            </button>

            <Sidebar isOpen={sidebarOpen} toggle={() => setSidebarOpen(false)} currentLang={language} setLang={setLanguage} />
            
            <div className="max-w-6xl mx-auto pt-20">
                <HeroText intro="your music is" highlight="cooked" midsentence="honestly, it's" credits="Gemini" />
                <TextInputCard language={language} />
            </div>
        </main>
    );
}