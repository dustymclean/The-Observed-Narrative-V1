
import React, { useState } from 'react';
import { PhotoAsset, GalleryCategory, LicenseTier } from '../types';
import { generateImageNarrative } from '../services/geminiService';

interface AdminDashboardProps {
  photos: PhotoAsset[];
  onAddPhoto: (photo: PhotoAsset) => void;
  onTogglePublic: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ photos, onAddPhoto, onTogglePublic }) => {
  const [uploading, setUploading] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState<GalleryCategory>(GalleryCategory.STREET);
  const [newClientId, setNewClientId] = useState('');

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    
    // Simulate high-end processing pipeline
    const meta = { aperture: 'f/2.0', iso: '100', shutter: '1/250', lens: '35mm' };
    const aiNarrative = await generateImageNarrative(newCat, meta);

    const newPhoto: PhotoAsset = {
      id: Date.now().toString(),
      url: `https://picsum.photos/id/${Math.floor(Math.random() * 500)}/1200/800`,
      thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500)}/400/300`,
      category: newCat,
      title: newTitle || 'Untitled Asset',
      description: aiNarrative,
      isPublic: !newClientId,
      clientId: newClientId || undefined,
      metadata: meta
    };

    setTimeout(() => {
      onAddPhoto(newPhoto);
      setUploading(false);
      setNewTitle('');
      setNewClientId('');
    }, 1000);
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-4 gap-8">
      {/* Sidebar - Pipeline */}
      <div className="xl:col-span-1 space-y-8">
        <div className="glass p-8 rounded-lg">
          <h2 className="text-xl font-serif mb-6 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full brass-bg animate-pulse" />
            Ingestion Engine
          </h2>
          
          <form onSubmit={handleUpload} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] tracking-widest opacity-40 uppercase">Asset Title</label>
              <input 
                type="text" 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-black/40 border border-white/10 px-4 py-3 rounded text-sm focus:brass-border focus:outline-none"
                placeholder="Observed Narrative #..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] tracking-widest opacity-40 uppercase">Global Category</label>
              <select 
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as GalleryCategory)}
                className="w-full bg-black/40 border border-white/10 px-4 py-3 rounded text-sm focus:brass-border focus:outline-none"
              >
                {Object.values(GalleryCategory).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] tracking-widest opacity-40 uppercase">Client Assignment (Optional)</label>
              <input 
                type="text" 
                value={newClientId}
                onChange={(e) => setNewClientId(e.target.value)}
                className="w-full bg-black/40 border border-white/10 px-4 py-3 rounded text-sm focus:brass-border focus:outline-none"
                placeholder="e.g. demo-client"
              />
            </div>

            <button 
              type="submit"
              disabled={uploading}
              className="w-full py-4 border brass-border brass-text text-xs tracking-widest hover:brass-bg hover:text-white transition-all uppercase font-bold"
            >
              {uploading ? 'Processing Bitstream...' : 'Push to Cloud'}
            </button>
          </form>
        </div>

        <div className="glass p-8 rounded-lg">
          <h3 className="text-sm tracking-[0.2em] opacity-40 uppercase mb-4">Infrastructure Status</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs">S3 Storage (Active)</span>
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs">Database (Encrypted)</span>
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs">AI Inference API</span>
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Control Panel */}
      <div className="xl:col-span-3">
        <div className="glass rounded-lg overflow-hidden">
          <div className="bg-white/5 px-8 py-4 border-b border-white/10 flex justify-between items-center">
            <h2 className="font-serif italic text-lg">Asset Management Console</h2>
            <div className="flex gap-4">
              <span className="text-[10px] brass-text bg-white/5 px-2 py-1 rounded">PUBLIC: {photos.filter(p => p.isPublic).length}</span>
              <span className="text-[10px] brass-text bg-white/5 px-2 py-1 rounded">PRIVATE: {photos.filter(p => !p.isPublic).length}</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[10px] tracking-widest opacity-40 uppercase">
                  <th className="p-6 font-medium">Asset</th>
                  <th className="p-6 font-medium">Category</th>
                  <th className="p-6 font-medium">Assignment</th>
                  <th className="p-6 font-medium">Status</th>
                  <th className="p-6 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {photos.slice().reverse().map((photo) => (
                  <tr key={photo.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <img src={photo.thumbnail} className="w-12 h-12 rounded object-cover" alt="" />
                        <div>
                          <p className="text-sm font-medium">{photo.title}</p>
                          <p className="text-[10px] opacity-40 font-mono">#{photo.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="text-[10px] tracking-widest border border-white/20 px-2 py-1 rounded">{photo.category}</span>
                    </td>
                    <td className="p-6">
                      <span className="text-xs opacity-60">{photo.clientId || 'PUBLIC GALLERY'}</span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${photo.isPublic ? 'bg-green-500' : 'bg-orange-500'}`} />
                        <span className="text-xs">{photo.isPublic ? 'Published' : 'Vaulted'}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <button 
                        onClick={() => onTogglePublic(photo.id)}
                        className="text-[10px] tracking-widest uppercase brass-text hover:underline"
                      >
                        {photo.isPublic ? 'Move to Vault' : 'Push to Site'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
