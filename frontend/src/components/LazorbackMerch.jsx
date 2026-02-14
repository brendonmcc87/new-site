import React from 'react';
import { Zap, ShoppingCart } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { lazorbackMerch } from '../mock/data';

const LazorbackMerch = () => {
  const handleBuyNow = (product) => {
    // Mock purchase functionality
    alert(`Purchasing ${product.name}!`);
  };

  return (
    <section id="merch" className="py-24 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, #39ff14 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative group">
              <img 
                src="/lazorback-logo.png" 
                alt="Lazorback Logo" 
                className="w-16 h-16 object-contain transition-transform duration-300 group-hover:rotate-12"
              />
              <div className="absolute inset-0 blur-xl bg-[#39ff14] opacity-40"></div>
            </div>
            <Badge className="bg-[#39ff14] text-black font-bold text-sm px-4 py-1">
              OFFICIAL MERCH
            </Badge>
            <div className="relative group">
              <img 
                src="/lazorback-logo.png" 
                alt="Lazorback Logo" 
                className="w-16 h-16 object-contain transition-transform duration-300 group-hover:-rotate-12"
              />
              <div className="absolute inset-0 blur-xl bg-[#39ff14] opacity-40"></div>
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white">
            LAZORBACK <span className="text-[#39ff14] neon-text">BRAND</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Exclusive Lazorback Customs branded merchandise - wear the badge of quality
          </p>
        </div>

        {/* Merch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {lazorbackMerch.map((product) => (
            <Card 
              key={product.id}
              className="bg-neutral-900/70 border-[#39ff14]/30 hover:border-[#39ff14] transition-all duration-300 hover:shadow-2xl hover:shadow-[#39ff14]/30 group overflow-hidden backdrop-blur-sm hover:-translate-y-2"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden aspect-square">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#39ff14]/0 group-hover:bg-[#39ff14]/10 transition-all duration-300"></div>
                
                {/* Lazorback Logo Overlay */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <img 
                    src="/lazorback-logo.png" 
                    alt="Lazorback Logo" 
                    className="w-24 h-24 object-contain"
                  />
                </div>
              </div>

              {/* Product Info */}
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#39ff14] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-400">{product.description}</p>
                </div>
                
                <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
                  <span className="text-2xl font-bold text-[#39ff14]">{product.price}</span>
                  <Button 
                    onClick={() => handleBuyNow(product)}
                    className="bg-[#39ff14] text-black hover:bg-[#2de00f] font-bold shadow-lg shadow-[#39ff14]/40 group-hover:scale-105 transition-all"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Buy Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Brand Statement */}
        <div className="text-center mt-16 p-8 bg-neutral-900/30 border border-[#39ff14]/20 rounded-lg backdrop-blur-sm max-w-3xl mx-auto">
          <div className="relative inline-block mb-4">
            <img 
              src="/lazorback-logo.png" 
              alt="Lazorback Logo" 
              className="w-20 h-20 object-contain mx-auto"
            />
            <div className="absolute inset-0 blur-2xl bg-[#39ff14] opacity-50"></div>
          </div>
          <p className="text-gray-300 text-lg">
            Every piece of Lazorback merchandise represents our commitment to{' '}
            <span className="text-[#39ff14] font-bold">quality craftsmanship</span> and{' '}
            <span className="text-[#39ff14] font-bold">bold design</span>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LazorbackMerch;
