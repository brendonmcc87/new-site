import React, { useState } from 'react';
import { Badge } from './ui/badge';
import { galleryImages } from '../mock/data';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-black to-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-[#39ff14]/10 text-[#39ff14] border-[#39ff14]/30 hover:bg-[#39ff14]/20 text-sm px-4 py-1">
            OUR PORTFOLIO
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-black text-white">
            WORK <span className="text-[#39ff14] neon-text">GALLERY</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Browse our collection of custom embroidery and laser art projects
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((item) => (
            <div 
              key={item.id}
              className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
              onClick={() => setSelectedImage(item)}
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <Badge className="bg-[#39ff14] text-black font-bold w-fit mb-2">
                  {item.category}
                </Badge>
                <h3 className="text-white font-bold text-lg">{item.title}</h3>
              </div>

              {/* Neon Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#39ff14] transition-colors duration-300 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-[#39ff14] transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedImage.image} 
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg shadow-2xl shadow-[#39ff14]/30"
            />
            <div className="mt-6 text-center space-y-2">
              <Badge className="bg-[#39ff14] text-black font-bold">
                {selectedImage.category}
              </Badge>
              <h3 className="text-white font-bold text-2xl">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
