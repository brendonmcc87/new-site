import React from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const PromoBanner = ({ onQuoteClick }) => {
  return (
    <section className="py-16 bg-gradient-to-r from-[#39ff14] via-[#2de00f] to-[#39ff14] relative overflow-hidden">
      {/* Animated background effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(0,0,0,.1) 35px, rgba(0,0,0,.1) 70px)`
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/90 rounded-full backdrop-blur-sm animate-pulse">
            <Sparkles className="w-5 h-5 text-[#39ff14]" />
            <span className="text-white text-sm font-bold tracking-wider">LIMITED TIME OFFER</span>
            <Sparkles className="w-5 h-5 text-[#39ff14]" />
          </div>

          {/* Main Message */}
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black leading-tight">
              WHILE SUPPLIES LAST!
            </h2>
            <div className="bg-black/10 backdrop-blur-sm rounded-2xl p-6 max-w-4xl mx-auto border-4 border-black/20">
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <Gift className="w-12 h-12 text-black" />
                <p className="text-2xl sm:text-3xl font-bold text-black">
                  Buy ANY Personalized Hat
                  <br />
                  <span className="text-3xl sm:text-4xl">Get a FREE Lazorback Custom Hat!</span>
                </p>
                <Gift className="w-12 h-12 text-black" />
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-4">
            <Button 
              onClick={onQuoteClick}
              size="lg"
              className="bg-black text-[#39ff14] hover:bg-neutral-900 font-black text-xl px-12 py-8 shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-black"
            >
              CLAIM YOUR FREE HAT NOW!
            </Button>
          </div>

          {/* Small print */}
          <p className="text-black/70 text-sm font-semibold">
            📞 Call or Text: <a href="tel:+18704803903" className="underline hover:text-black">(870) 480-3903</a> to place your order
          </p>
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-8 border-l-8 border-black/20"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-8 border-r-8 border-black/20"></div>
    </section>
  );
};

export default PromoBanner;
