
import React from 'react';

export const COLORS = {
  OBSIDIAN: '#0D0D0D',
  PAPER: '#F5F5F7',
  BRASS: '#B5A642',
  CHARCOAL: '#2C2C2C',
};

export const Logo: React.FC<{ size?: number; className?: string }> = ({ size = 64, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" className={className}>
    <circle cx="100" cy="100" r="95" fill="none" stroke={COLORS.BRASS} strokeWidth="1" />
    <path d="M40 100 C 40 40, 160 40, 160 100 C 160 160, 40 160, 40 100" fill="none" stroke={COLORS.BRASS} strokeWidth="2" strokeDasharray="5,5" />
    <text x="100" y="95" textAnchor="middle" fill={COLORS.PAPER} fontFamily="Playfair Display" fontSize="24" fontWeight="bold">WG</text>
    <text x="100" y="120" textAnchor="middle" fill={COLORS.BRASS} fontFamily="Inter" fontSize="10" letterSpacing="4">THE OBSERVED NARRATIVE</text>
  </svg>
);
