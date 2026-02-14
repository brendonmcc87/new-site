import React from 'react';
import { Scissors, Zap, Settings, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { services } from '../mock/data';

const iconMap = {
  Scissors,
  Zap,
  Settings
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-black to-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-[#39ff14]/10 text-[#39ff14] border-[#39ff14]/30 hover:bg-[#39ff14]/20 text-sm px-4 py-1">
            WHAT WE DO
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-black text-white">
            OUR <span className="text-[#39ff14] neon-text">SERVICES</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Premium custom work tailored to your exact specifications
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card 
                key={service.id}
                className="bg-neutral-900/50 border-neutral-800 hover:border-[#39ff14]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#39ff14]/20 hover:-translate-y-2 backdrop-blur-sm group relative overflow-hidden"
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#39ff14]/0 to-[#39ff14]/0 group-hover:from-[#39ff14]/5 group-hover:to-transparent transition-all duration-300"></div>
                
                {service.comingSoon && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-[#39ff14] text-black font-bold">
                      COMING SOON
                    </Badge>
                  </div>
                )}

                <CardHeader className="relative">
                  <div className="w-16 h-16 bg-[#39ff14]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#39ff14]/20 transition-colors border border-[#39ff14]/20">
                    <Icon className="w-8 h-8 text-[#39ff14]" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-white group-hover:text-[#39ff14] transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400 text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative">
                  <ul className="space-y-3">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3 text-gray-300">
                        <Check className="w-5 h-5 text-[#39ff14] flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
