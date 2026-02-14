import React from 'react';
import { Package, Check } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { readyMadeApparel } from '../mock/data';

const ReadyMadeApparel = () => {
  const handleAddToCart = (product) => {
    // Mock cart functionality
    alert(`Added ${product.name} to cart!`);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-neutral-950 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-[#39ff14]/10 text-[#39ff14] border-[#39ff14]/30 hover:bg-[#39ff14]/20 text-sm px-4 py-1">
            READY TO SHIP
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-black text-white">
            READY-MADE <span className="text-[#39ff14] neon-text">APPAREL</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Premium quality items ready for immediate purchase - no wait time
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {readyMadeApparel.map((product) => (
            <Card 
              key={product.id}
              className="bg-neutral-900/50 border-neutral-800 hover:border-[#39ff14]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#39ff14]/20 group overflow-hidden backdrop-blur-sm"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden aspect-square">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* In Stock Badge */}
                {product.inStock && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-[#39ff14] text-black font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      In Stock
                    </Badge>
                  </div>
                )}

                {/* Quick View */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button 
                    onClick={() => handleAddToCart(product)}
                    className="bg-[#39ff14] text-black hover:bg-[#2de00f] font-bold shadow-lg shadow-[#39ff14]/40"
                  >
                    <Package className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <CardContent className="p-4 space-y-3">
                <h3 className="text-lg font-bold text-white group-hover:text-[#39ff14] transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#39ff14]">{product.price}</span>
                  {product.inStock && (
                    <span className="text-sm text-gray-400">Ready to ship</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReadyMadeApparel;
