
import React from 'react';
import { View, GalleryCategory } from '../types';

interface LandingPageProps {
  navigateTo: (view: View, category?: GalleryCategory) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ navigateTo }) => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-concert-photographer-capturing-a-drummer-on-stage-34502-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/20 via-transparent to-[#0D0D0D]" />
        
        <div className="relative z-10 text-center px-4">
          <h2 className="text-xs tracking-[0.4em] brass-text uppercase mb-6 font-semibold animate-pulse">Available in Oxford, Mississippi</h2>
          <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">The Observed <br /><span className="italic">Narrative</span></h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-80 font-light mb-12">
            Journalistic intent meets high-end art. Capturing the story found in the silence of a street corner or the energy of a concert stage.
          </p>
          <button 
            onClick={() => navigateTo('GALLERY')}
            className="px-10 py-4 border-2 brass-border text-sm tracking-[0.3em] font-bold hover:brass-bg hover:text-white transition-all uppercase"
          >
            Enter Gallery
          </button>
        </div>
      </section>

      {/* Portals */}
      <section className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-[600px] border-t border-white/10">
        {[
          { 
            title: 'The Stage', 
            cat: GalleryCategory.CONCERT, 
            img: 'https://picsum.photos/id/1082/800/1200',
            desc: 'High-octane concert photography that echoes the rhythm.'
          },
          { 
            title: 'The Sanctuary', 
            cat: GalleryCategory.BOUDOIR, 
            img: 'https://picsum.photos/id/445/800/1200',
            desc: 'Intimate, empowering portraits in a secure, private setting.'
          },
          { 
            title: 'The Pavement', 
            cat: GalleryCategory.STREET, 
            img: 'https://picsum.photos/id/1015/800/1200',
            desc: 'Candid stories from the grit and soul of the city.'
          }
        ].map((item, idx) => (
          <div 
            key={idx} 
            className="group relative overflow-hidden cursor-pointer border-r last:border-0 border-white/10"
            onClick={() => navigateTo('GALLERY', item.cat)}
          >
            <img 
              src={item.img} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-60" 
              alt={item.title} 
            />
            <div className="relative h-full flex flex-col justify-end p-12 bg-gradient-to-t from-black via-transparent to-transparent">
              <h3 className="text-3xl font-serif mb-4">{item.title}</h3>
              <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-6 font-light">{item.desc}</p>
              <div className="w-12 h-0.5 bg-[#B5A642] transition-all group-hover:w-full" />
            </div>
          </div>
        ))}
      </section>

      {/* Trust & Gear Fund */}
      <section className="py-24 px-6 bg-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif mb-8 italic">Technologist & Artist</h2>
          <p className="text-xl opacity-70 mb-16 leading-relaxed">
            Will Grigsby is a Notary Public and professional technologist. This unique background ensures your sensitive galleries are encrypted and your commercial assets are licensed with legal precision.
          </p>
          
          <div className="glass p-8 rounded-lg max-w-md mx-auto">
            <h4 className="text-sm tracking-widest brass-text mb-4 uppercase">Specialized Gear Fund</h4>
            <div className="flex justify-between text-xs mb-2 opacity-60">
              <span>Macro & Astrophotography Kit</span>
              <span>72% Funded</span>
            </div>
            <div className="w-full h-2 bg-black rounded-full overflow-hidden">
              <div className="h-full brass-bg w-[72%] shadow-[0_0_10px_rgba(181,166,66,0.5)]" />
            </div>
            <p className="mt-4 text-xs opacity-50">Invest in the vision. Every session helps build the Macro/Astro lab.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
