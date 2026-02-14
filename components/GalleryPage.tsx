
import React, { useState } from 'react';
import { PhotoAsset, GalleryCategory } from '../types';

interface GalleryPageProps {
  category: GalleryCategory | null;
  photos: PhotoAsset[];
}

const GalleryPage: React.FC<GalleryPageProps> = ({ category, photos }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoAsset | null>(null);

  return (
    <div className="px-6 py-12 max-w-7xl mx-auto">
      <header className="mb-16 text-center">
        <h1 className="text-5xl font-serif mb-4">{category || 'The Portfolio'}</h1>
        <div className="w-24 h-1 brass-bg mx-auto mb-6" />
        <p className="max-w-xl mx-auto opacity-60">
          A collection of moments captured through the lens of intentional observation.
        </p>
      </header>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {photos.map((photo) => (
          <div 
            key={photo.id} 
            className="relative group cursor-pointer overflow-hidden rounded-sm break-inside-avoid"
            onClick={() => setSelectedPhoto(photo)}
          >
            <img 
              src={photo.thumbnail} 
              className="w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105" 
              alt={photo.title}
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
              <span className="text-xs brass-text tracking-widest uppercase mb-1">{photo.category}</span>
              <h3 className="font-serif text-lg">{photo.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-full max-h-full flex flex-col md:flex-row gap-8 items-center">
            <button className="absolute -top-12 right-0 text-white text-4xl" onClick={() => setSelectedPhoto(null)}>&times;</button>
            <img 
              src={selectedPhoto.url} 
              className="max-h-[70vh] md:max-h-[85vh] object-contain shadow-2xl" 
              alt={selectedPhoto.title}
            />
            <div className="w-full md:w-80 flex flex-col gap-6 animate-in slide-in-from-right duration-500">
              <h2 className="text-3xl font-serif">{selectedPhoto.title}</h2>
              <div className="grid grid-cols-2 gap-4 text-xs tracking-widest opacity-60">
                <div className="border-b border-white/10 pb-2">
                  <p className="brass-text mb-1">APERTURE</p>
                  <p>{selectedPhoto.metadata?.aperture || 'N/A'}</p>
                </div>
                <div className="border-b border-white/10 pb-2">
                  <p className="brass-text mb-1">ISO</p>
                  <p>{selectedPhoto.metadata?.iso || 'N/A'}</p>
                </div>
                <div className="border-b border-white/10 pb-2">
                  <p className="brass-text mb-1">SHUTTER</p>
                  <p>{selectedPhoto.metadata?.shutter || 'N/A'}</p>
                </div>
                <div className="border-b border-white/10 pb-2">
                  <p className="brass-text mb-1">LENS</p>
                  <p>{selectedPhoto.metadata?.lens || 'N/A'}</p>
                </div>
              </div>
              <button className="mt-4 px-6 py-3 border border-white/20 text-xs tracking-widest hover:brass-border hover:brass-text transition-all">
                ENQUIRE ABOUT THIS ASSET
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
