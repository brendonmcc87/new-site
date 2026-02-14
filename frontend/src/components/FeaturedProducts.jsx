import React from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { featuredProducts } from '../mock/data';

const FeaturedProducts = ({ onQuoteClick }) => {
  return (
    <section id="products" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-[#39ff14]/10 text-[#39ff14] border-[#39ff14]/30 hover:bg-[#39ff14]/20 text-sm px-4 py-1">
            TOP SELLERS
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-black text-white">
            FEATURED <span className="text-[#39ff14] neon-text">PRODUCTS</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our most popular custom items - Hats & Hoodies customized to perfection
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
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
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <Badge className="bg-[#39ff14] text-black font-bold">
                    {product.category}
                  </Badge>
                </div>

                {/* Quick Action */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button 
                    onClick={onQuoteClick}
                    className="bg-[#39ff14] text-black hover:bg-[#2de00f] font-bold shadow-lg shadow-[#39ff14]/40"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Customize
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-[#39ff14] text-[#39ff14]" />
                  ))}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#39ff14] transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-400">{product.description}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xl font-bold text-[#39ff14]">{product.price}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button 
            onClick={onQuoteClick}
            size="lg"
            className="bg-[#39ff14] text-black hover:bg-[#2de00f] font-bold text-lg px-8 py-6 shadow-xl shadow-[#39ff14]/40 hover:shadow-[#39ff14]/60 hover:scale-105 transition-all duration-300"
          >
            Get Your Custom Design
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
