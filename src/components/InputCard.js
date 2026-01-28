'use client';

import React, { useState, useEffect } from 'react';


export const HeroText = ({ intro, highlight, midsentence, credits }) => {
    return (
        <div className="text-center py-12 flex flex-col items-center">
            {/* Intro */}
            <h2 className="text-3xl md:text-4xl font-extrabold font-mono tracking-widest text-white/60 uppercase">
                {intro}
            </h2>

            {/* Midsentence */}
            <p className="my-2 text-2xl italic text-white/40 font-mono">
                {midsentence}
            </p>

            {/* The Highlight Container */}
            <div className="relative inline-block">
                <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-none">
                    <span
                        className="bg-cover bg-clip-text text-transparent inline-block pb-2"
                        style={{
                            backgroundImage: `url('Fire.jpeg')`,
                            backgroundPosition: '50% 70%',
                            WebkitBackgroundClip: 'text',
                        }}
                    >
                        {highlight}
                    </span>
                </h1>

                {/* The Credits - Styled like midsentence, pinned to bottom right */}
                <span className="absolute -bottom-4 right-0 text-xl italic text-white/40 font-mono whitespace-nowrap">
                    —  {credits}
                </span>
            </div>
        </div>
    );
};

// A simple typewriter effect to make the roast feel "live"
const Typewriter = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    setDisplayedText(''); // Reset when new roast comes in
    let i = 0;
    const timer = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) clearInterval(timer);
    }, 30); // Speed of typing
    return () => clearInterval(timer);
  }, [text]);

  return <span>{displayedText}</span>;
};

export const TextInputCard = ({ PlaceholderText, ButtonText }) => {
    const [inputValue, setInputValue] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [roast, setRoast] = useState(''); // New state for the roast text

    const handleCook = async () => {
        const spotifyRegex = /open\.spotify\.com\/playlist\/[a-zA-Z0-9]+/;
        const appleRegex = /music\.apple\.com\/[a-z]{2}\/playlist\//;

        if (!inputValue) {
            setError("Don't be shy, drop the link.");
            return;
        }

        if (spotifyRegex.test(inputValue) || appleRegex.test(inputValue)) {
            setError('');
            setRoast(''); // Clear previous roast
            setIsLoading(true);

            try {
                const response = await fetch('/api/cook', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ playlistUrl: inputValue }),
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Failed to fetch playlist");
                }

                // SUCCESS: Save the roast to state
                if (data.roast) {
                    setRoast(data.roast);
                }

            } catch (err) {
                setError(err.message === "Failed to fetch" ? "Server is down" : err.message);
            } finally {
                setIsLoading(false);
            }
        } else {
            setError("That's not a playlist link, you absolute donut.");
        }
    };

    return (
        <div className="flex flex-col items-center w-full">
            <div className="relative group max-w-2xl mx-auto mt-10 w-full">
                {error && (
                    <p className="absolute -top-8 left-6 text-red-500 font-mono text-xs uppercase tracking-tighter animate-bounce">
                        {error}
                    </p>
                )}

                <div className={`absolute -inset-px rounded-full bg-linear-to-r from-blue-600 to-purple-600 opacity-0 transition-opacity duration-300 pointer-events-none ${error ? 'from-red-600 to-red-900 opacity-100' : 'group-focus-within:opacity-100'}`} />

                <div className="relative z-10 flex items-center bg-[#121212] p-1.5 pl-6 rounded-full border border-white/10 transition-all duration-300 backdrop-blur-md">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => {
                            setInputValue(e.target.value);
                            if (error) setError('');
                        }}
                        placeholder={PlaceholderText}
                        className="grow bg-transparent outline-none text-lg py-3 text-white placeholder:text-gray-500 w-full"
                    />

                    <button 
                        onClick={handleCook}
                        disabled={isLoading}
                        className="ml-2 bg-linear-to-r from-blue-600 to-purple-600 text-white font-bold py-3.5 px-10 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Cooking..." : ButtonText}
                    </button>
                </div>
            </div>

            {/* THE ROAST DISPLAY AREA */}
            {roast && (
                <div className="mt-12 max-w-2xl p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl animate-in fade-in zoom-in duration-500">
                    <h3 className="text-red-500 font-mono text-xs uppercase tracking-[0.3em] mb-4">The Verdict</h3>
                    <p className="text-white text-xl md:text-2xl font-medium leading-relaxed italic font-serif">
                        "<Typewriter text={roast} />"
                    </p>
                    <div className="mt-6 flex gap-2">
                        <div className="h-1 w-12 bg-red-600" />
                        <div className="h-1 w-4 bg-red-600/40" />
                    </div>
                </div>
            )}
        </div>
    );
};