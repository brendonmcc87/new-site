import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const Hero = ({ onQuoteClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1720036237085-354bdcfb6a14?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwyfHxkYXJrJTIwaW5kdXN0cmlhbCUyMHdvcmtzaG9wfGVufDB8fHxibGFja3wxNzcxMDY4MTk3fDA&ixlib=rb-4.1.0&q=85" 
          alt="Industrial Workshop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black"></div>
        <div className="absolute inset-0 bg-[#39ff14]/5"></div>
      </div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(#39ff14 1px, transparent 1px), linear-gradient(90deg, #39ff14 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="space-y-8 animate-fade-in">
          {/* Logo Badge */}
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <img 
                src="/lazorback-logo.png" 
                alt="Lazorback Customs" 
                className="w-32 h-32 object-contain animate-pulse-slow"
              />
              <div className="absolute inset-0 blur-2xl bg-[#39ff14] opacity-40 group-hover:opacity-60 transition-opacity"></div>
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#39ff14]/10 border border-[#39ff14]/30 rounded-full backdrop-blur-sm">
            <div className="w-2 h-2 bg-[#39ff14] rounded-full animate-pulse"></div>
            <span className="text-[#39ff14] text-sm font-semibold tracking-wide">CUSTOM CRAFTSMANSHIP</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight">
            UNLEASH YOUR
            <br />
            <span className="text-[#39ff14] neon-text">CREATIVE VISION</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Premium custom embroidery, laser art, and CNC work. 
            <br />
            <span className="text-white font-semibold">Transform your ideas into reality.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button 
              onClick={onQuoteClick}
              size="lg"
              className="bg-[#39ff14] text-black hover:bg-[#2de00f] font-bold text-lg px-8 py-6 shadow-2xl shadow-[#39ff14]/40 transition-all duration-300 hover:shadow-[#39ff14]/60 hover:scale-105 group"
            >
              Request Custom Quote
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              size="lg"
              variant="outline"
              className="border-2 border-[#39ff14] text-[#39ff14] hover:bg-[#39ff14] hover:text-black font-bold text-lg px-8 py-6 transition-all duration-300"
            >
              View Our Work
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-16">
            <div className="space-y-2">
              <div className="text-4xl font-black text-[#39ff14] neon-text">500+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Projects Done</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-black text-[#39ff14] neon-text">100%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Custom Work</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-black text-[#39ff14] neon-text">24/7</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#39ff14] rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-[#39ff14] rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
