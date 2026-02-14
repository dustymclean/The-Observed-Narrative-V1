
import React, { useState, useEffect } from 'react';
import { View, PhotoAsset, GalleryCategory, LicenseTier } from './types';
import { Logo, COLORS } from './constants';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import GalleryPage from './components/GalleryPage';
import PortalLogin from './components/PortalLogin';
import ClientVaultView from './components/ClientVaultView';
import AdminDashboard from './components/AdminDashboard';

// Initial Mock Data
const INITIAL_PHOTOS: PhotoAsset[] = [
  {
    id: '1',
    url: 'https://picsum.photos/id/1015/1200/800',
    thumbnail: 'https://picsum.photos/id/1015/400/300',
    category: GalleryCategory.STREET,
    title: 'Oxford Square at Dusk',
    isPublic: true,
    metadata: { aperture: 'f/2.8', iso: '800', shutter: '1/125', lens: '35mm' }
  },
  {
    id: '2',
    url: 'https://picsum.photos/id/1082/1200/800',
    thumbnail: 'https://picsum.photos/id/1082/400/300',
    category: GalleryCategory.CONCERT,
    title: 'Grit in the Spotlights',
    isPublic: true,
    metadata: { aperture: 'f/1.8', iso: '3200', shutter: '1/500', lens: '85mm' }
  },
  {
    id: '3',
    url: 'https://picsum.photos/id/1029/1200/800',
    thumbnail: 'https://picsum.photos/id/1029/400/300',
    category: GalleryCategory.MACRO_ASTRO,
    title: 'Observed Cosmos',
    isPublic: true,
    metadata: { aperture: 'f/5.6', iso: '1600', shutter: '30s', lens: '14mm' }
  },
  {
    id: '4',
    url: 'https://picsum.photos/id/445/1200/800',
    thumbnail: 'https://picsum.photos/id/445/400/300',
    category: GalleryCategory.BOUDOIR,
    title: 'Soft Shadows',
    isPublic: false,
    clientId: 'demo-client',
    metadata: { aperture: 'f/1.4', iso: '400', shutter: '1/200', lens: '50mm' }
  }
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('HOME');
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | null>(null);
  const [photos, setPhotos] = useState<PhotoAsset[]>(INITIAL_PHOTOS);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeVaultClient, setActiveVaultClient] = useState<string | null>(null);

  const navigateTo = (view: View, category?: GalleryCategory) => {
    setCurrentView(view);
    if (category) setSelectedCategory(category);
  };

  const handleLogin = (clientId: string) => {
    setActiveVaultClient(clientId);
    setCurrentView('VAULT');
  };

  const addPhoto = (photo: PhotoAsset) => {
    setPhotos(prev => [...prev, photo]);
  };

  const togglePublic = (id: string) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, isPublic: !p.isPublic } : p));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar navigateTo={navigateTo} currentView={currentView} />
      
      <main className="flex-grow pt-20">
        {currentView === 'HOME' && <LandingPage navigateTo={navigateTo} />}
        {currentView === 'GALLERY' && <GalleryPage category={selectedCategory} photos={photos.filter(p => p.isPublic && (selectedCategory ? p.category === selectedCategory : true))} />}
        {currentView === 'PORTAL' && <PortalLogin onLogin={handleLogin} />}
        {currentView === 'VAULT' && activeVaultClient && (
          <ClientVaultView 
            clientId={activeVaultClient} 
            photos={photos.filter(p => p.clientId === activeVaultClient)} 
          />
        )}
        {currentView === 'ADMIN' && (
          <AdminDashboard 
            photos={photos} 
            onAddPhoto={addPhoto} 
            onTogglePublic={togglePublic} 
          />
        )}
      </main>

      <footer className="py-12 px-6 border-t border-white/10 bg-black/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <Logo size={48} />
            <div>
              <p className="font-serif text-xl">Will Grigsby</p>
              <p className="text-sm opacity-60">Professional Photographer | Oxford, MS</p>
            </div>
          </div>
          <div className="flex gap-8 text-sm uppercase tracking-widest opacity-60">
            <button onClick={() => navigateTo('HOME')} className="hover:text-[#B5A642] transition-colors">Home</button>
            <button onClick={() => navigateTo('GALLERY')} className="hover:text-[#B5A642] transition-colors">Gallery</button>
            <button onClick={() => navigateTo('PORTAL')} className="hover:text-[#B5A642] transition-colors">Client Vault</button>
            <button onClick={() => navigateTo('ADMIN')} className="hover:text-[#B5A642] transition-colors">Admin</button>
          </div>
          <p className="text-xs opacity-40">© {new Date().getFullYear()} The Observed Narrative. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
