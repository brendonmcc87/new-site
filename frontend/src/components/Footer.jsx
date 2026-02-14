import React from 'react';
import { Zap, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { Button } from './ui/button';

const Footer = ({ onQuoteClick }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-neutral-900">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center space-x-3 group">
              <div className="relative">
                <img 
                  src="/lazorback-logo.png" 
                  alt="Lazorback Customs Logo" 
                  className="w-14 h-14 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                />
                <div className="absolute inset-0 blur-xl bg-[#39ff14] opacity-40 group-hover:opacity-60 transition-opacity"></div>
              </div>
              <span className="text-2xl font-bold text-white tracking-wider">
                LAZORBACK <span className="text-[#39ff14]">CUSTOMS</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Premium custom embroidery, laser art, and CNC work. 
              We transform your creative vision into high-quality, personalized products.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400 hover:text-[#39ff14] transition-colors">
                <Mail className="w-5 h-5" />
                <a href="mailto:info@lazorbackcustoms.com">info@lazorbackcustoms.com</a>
              </div>
              <div className="flex items-center gap-3 text-gray-400 hover:text-[#39ff14] transition-colors">
                <Phone className="w-5 h-5" />
                <a href="tel:+15551234567">(555) 123-4567</a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>Your City, State 12345</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#39ff14] transition-colors text-sm"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#39ff14] transition-colors text-sm"
                >
                  Products
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('merch')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#39ff14] transition-colors text-sm"
                >
                  Merch
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#39ff14] transition-colors text-sm"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button 
                  onClick={onQuoteClick}
                  className="text-gray-400 hover:text-[#39ff14] transition-colors text-sm"
                >
                  Get Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">Custom Embroidery</li>
              <li className="text-gray-400 text-sm">Custom Laser Art</li>
              <li className="text-gray-400 text-sm">CNC Router Work</li>
              <li className="text-gray-400 text-sm">Ready-Made Apparel</li>
              <li className="text-gray-400 text-sm">Brand Merchandise</li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 pt-12 border-t border-neutral-900">
          <div className="bg-neutral-900/50 border border-[#39ff14]/20 rounded-lg p-8 text-center space-y-4">
            <h3 className="text-2xl font-bold text-white">
              Ready to bring your <span className="text-[#39ff14] neon-text">vision to life?</span>
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Get a free quote for your custom project today. Fast turnaround, premium quality guaranteed.
            </p>
            <Button 
              onClick={onQuoteClick}
              size="lg"
              className="bg-[#39ff14] text-black hover:bg-[#2de00f] font-bold text-lg px-8 py-6 shadow-xl shadow-[#39ff14]/40 hover:shadow-[#39ff14]/60 hover:scale-105 transition-all"
            >
              Request Your Quote
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Lazorback Customs. All rights reserved.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#39ff14] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#39ff14] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#39ff14] transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
