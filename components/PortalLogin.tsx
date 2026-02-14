
import React, { useState } from 'react';

interface PortalLoginProps {
  onLogin: (clientId: string) => void;
}

const PortalLogin: React.FC<PortalLoginProps> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate high-security check
    setTimeout(() => {
      if (password === 'client-demo') {
        onLogin('demo-client');
      } else {
        setError('Invalid access key. Please check your session details.');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/id/1029/1920/1080')] bg-cover bg-center blur-2xl opacity-20 scale-110" />
      
      <div className="relative z-10 glass p-12 rounded-lg max-w-md w-full text-center">
        <h2 className="text-3xl font-serif mb-4">The Observed Vault</h2>
        <p className="text-sm opacity-60 mb-8 uppercase tracking-widest">Client Portal & Delivery Engine</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Access Key"
              className="w-full bg-black/40 border border-white/10 px-6 py-4 rounded-sm text-center tracking-[0.3em] focus:outline-none focus:brass-border transition-all"
              required
            />
            {error && <p className="text-red-500 text-xs mt-4">{error}</p>}
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full brass-bg text-white py-4 font-bold tracking-[0.2em] uppercase hover:opacity-90 transition-all disabled:opacity-50"
          >
            {loading ? 'Decrypting Session...' : 'Execute Reveal'}
          </button>
        </form>

        <p className="mt-8 text-[10px] opacity-40 uppercase tracking-widest leading-relaxed">
          Sovereign Data Protection Active <br />
          End-to-End Encrypted | 256-Bit SSL
        </p>
      </div>
    </div>
  );
};

export default PortalLogin;
