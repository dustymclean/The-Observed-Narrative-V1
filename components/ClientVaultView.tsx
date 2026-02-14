
import React, { useEffect, useState } from 'react';
import { PhotoAsset, LicenseTier } from '../types';
import { generateLicenseContract } from '../services/geminiService';

interface ClientVaultViewProps {
  clientId: string;
  photos: PhotoAsset[];
}

const ClientVaultView: React.FC<ClientVaultViewProps> = ({ clientId, photos }) => {
  const [revealed, setRevealed] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoAsset | null>(null);
  const [licenseText, setLicenseText] = useState<string | null>(null);
  const [tier, setTier] = useState<LicenseTier>(LicenseTier.PERSONAL);

  useEffect(() => {
    // Cinematic delay to simulate "developing" in a darkroom
    const timer = setTimeout(() => setRevealed(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectLicense = async (tier: LicenseTier, photoId: string) => {
    setTier(tier);
    setLicenseText('Generating legal framework...');
    const text = await generateLicenseContract('Premium Client', tier, photoId);
    setLicenseText(text || null);
  };

  return (
    <div className={`transition-all duration-2000 ${revealed ? 'animate-darkroom' : 'opacity-0'}`}>
      <div className="px-6 py-12 max-w-7xl mx-auto">
        <header className="mb-16 border-b border-white/10 pb-12 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-4xl font-serif mb-2 italic">Welcome to the Sanctuary</h1>
            <p className="text-xs tracking-[0.3em] brass-text uppercase">Private Session for: Client #0012</p>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-40 mb-1">ASSETS PROTECTED BY</p>
            <p className="text-sm font-semibold tracking-widest">WILL GRIGSBY TECHNOLOGIES</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div 
              key={photo.id}
              className="relative aspect-[3/4] group cursor-pointer overflow-hidden bg-white/5"
              onClick={() => { setSelectedPhoto(photo); setLicenseText(null); }}
            >
              <img src={photo.thumbnail} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="px-4 py-2 border brass-border brass-text text-xs">REVIEW ASSET</button>
              </div>
              <div className="absolute top-4 left-4">
                <div className="w-8 h-8 border-t border-l brass-border opacity-60" />
              </div>
              <div className="absolute bottom-4 right-4 text-[10px] tracking-tighter opacity-30 rotate-90 origin-bottom-right">
                #OBSERVED-NARRATIVE-{photo.id}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Asset Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-[100] bg-black/98 flex items-center justify-center p-4">
          <div className="glass max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-lg flex flex-col md:flex-row">
            <div className="md:w-2/3 bg-black flex items-center justify-center p-4">
              <img src={selectedPhoto.url} className="max-h-[80vh] object-contain" alt="" />
            </div>
            <div className="md:w-1/3 p-10 flex flex-col">
              <div className="flex justify-between items-start mb-8">
                <h3 className="text-2xl font-serif italic">{selectedPhoto.title}</h3>
                <button onClick={() => setSelectedPhoto(null)} className="text-2xl opacity-40 hover:opacity-100">&times;</button>
              </div>

              <div className="mb-8">
                <p className="text-[10px] tracking-widest brass-text mb-4 uppercase font-bold">Select Licensing Tier</p>
                <div className="flex flex-col gap-2">
                  {[LicenseTier.PERSONAL, LicenseTier.COMMERCIAL_STANDARD, LicenseTier.COMMERCIAL_EXTENDED, LicenseTier.EXCLUSIVE].map((t) => (
                    <button 
                      key={t}
                      onClick={() => handleSelectLicense(t, selectedPhoto.id)}
                      className={`text-left px-4 py-3 border text-xs tracking-widest transition-all ${tier === t ? 'brass-border brass-text' : 'border-white/10 hover:border-white/30'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {licenseText && (
                <div className="bg-black/50 p-6 rounded mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <p className="text-[10px] opacity-40 mb-2 font-mono uppercase">License Summary #ID-{Math.floor(Math.random() * 99999)}</p>
                  <p className="text-sm font-light leading-relaxed italic opacity-80">{licenseText}</p>
                </div>
              )}

              <div className="mt-auto space-y-4">
                <button className="w-full brass-bg py-4 text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(181,166,66,0.3)]">
                  Unlock High-Res Download
                </button>
                <button className="w-full border border-white/10 py-4 text-xs tracking-widest uppercase hover:bg-white/5">
                  Order Fine Art Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientVaultView;
