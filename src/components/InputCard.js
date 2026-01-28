'use client';

import React from 'react';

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

export const TextInputCard = ({ PlaceholderText, ButtonText }) => {
  return (
    <div className="min-w-[35vw] mx-auto mt-6">
      <div className="flex items-center bg-white/3 border border-white/10 p-1.5 pl-5 rounded-full  focus-within:border-primary/30 focus-within:bg-primary-gradient/5transition-all duration-300">
        
        <input
          type="text"
          placeholder={PlaceholderText}
          className="grow bg-transparent outline-none text-base text-white placeholder:text-white/30"
        />

        <button className="bg-primary-gradient text-black text-sm font-semibold py-2.5 px-6 rounded-full hover:bg-gray-200 active:scale-95 ml-3 transition-all duration-200">
          {ButtonText}
        </button>
      </div>
    </div>
  );
};