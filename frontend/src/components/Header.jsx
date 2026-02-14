import React, { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { Button } from './ui/button';

const Header = ({ onQuoteClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-[#39ff14]/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative">
              <img 
                src="/lazorback-logo.png" 
                alt="Lazorback Customs Logo" 
                className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 blur-lg bg-[#39ff14] opacity-30 group-hover:opacity-50 transition-opacity"></div>
            </div>
            <span className="text-xl font-bold text-white tracking-wider">
              LAZORBACK <span className="text-[#39ff14]">CUSTOMS</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('services')} className="nav-link">Services</button>
            <button onClick={() => scrollToSection('products')} className="nav-link">Products</button>
            <button onClick={() => scrollToSection('merch')} className="nav-link">Merch</button>
            <button onClick={() => scrollToSection('gallery')} className="nav-link">Gallery</button>
            <Button 
              onClick={onQuoteClick}
              className="bg-[#39ff14] text-black hover:bg-[#2de00f] font-bold shadow-lg shadow-[#39ff14]/30 transition-all duration-300 hover:shadow-[#39ff14]/50 hover:scale-105"
            >
              Get Quote
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white hover:text-[#39ff14] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/98 backdrop-blur-lg border-t border-[#39ff14]/20">
          <div className="px-4 py-6 space-y-4">
            <button onClick={() => scrollToSection('services')} className="mobile-nav-link">Services</button>
            <button onClick={() => scrollToSection('products')} className="mobile-nav-link">Products</button>
            <button onClick={() => scrollToSection('merch')} className="mobile-nav-link">Merch</button>
            <button onClick={() => scrollToSection('gallery')} className="mobile-nav-link">Gallery</button>
            <Button 
              onClick={() => { onQuoteClick(); setIsMobileMenuOpen(false); }}
              className="w-full bg-[#39ff14] text-black hover:bg-[#2de00f] font-bold shadow-lg shadow-[#39ff14]/30"
            >
              Get Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
