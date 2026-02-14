
export enum GalleryCategory {
  CONCERT = 'Concert',
  BOUDOIR = 'Boudoir',
  STREET = 'Street',
  MACRO_ASTRO = 'Macro & Astro'
}

export enum LicenseTier {
  PERSONAL = 'Personal',
  COMMERCIAL_STANDARD = 'Commercial Standard',
  COMMERCIAL_EXTENDED = 'Commercial Extended',
  EXCLUSIVE = 'Exclusive / Buyout'
}

export interface PhotoAsset {
  id: string;
  url: string;
  thumbnail: string;
  category: GalleryCategory;
  title: string;
  description?: string;
  metadata?: {
    aperture?: string;
    iso?: string;
    shutter?: string;
    lens?: string;
    location?: string;
  };
  isPublic: boolean;
  clientId?: string;
  license?: LicenseTier;
}

export interface ClientVault {
  id: string;
  clientName: string;
  passwordHash: string;
  photoIds: string[];
  createdAt: string;
  lastAccessed?: string;
}

export type View = 'HOME' | 'GALLERY' | 'PORTAL' | 'ADMIN' | 'VAULT';
