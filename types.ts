// FIX: Add React import for using React types.
import type React from 'react';

export type Page = 'home' | 'about' | 'portfolio' | 'teaching' | 'contact' | 'login' | 'admin';

export type Theme = 'light' | 'dark';

export interface Project {
  id: number;
  title: string;
  category: 'Desktop' | 'Mobile' | 'Web';
  description: string;
  longDescription: string;
  techStack: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface MusicWork {
  id: number;
  title: string;
  artist: string;
  embedUrl: string;
  type: 'soundcloud' | 'youtube';
}

export interface Article {
  id: number;
  title:string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
  date: string;
}

export interface TimelineEvent {
  id: number; // Added id for easier state management
  year: string;
  title: string;
  description: string;
}

export interface Skill {
  name: string;
  // FIX: Replace JSX.Element with React.ReactElement to avoid global JSX namespace issues.
  icon: React.ReactElement;
}

export interface SiteConfig {
  logoUrl: string;
  socials: {
    email: string;
    whatsapp: string;
    instagram: string;
    facebook: string;
    youtube: string;
    threads: string;
    x: string;
    tiktok: string;
    telegram: string;
    linkedin: string;
    github: string;
  };
  googleMapsEmbedUrl: string;
}

export interface Message {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    date: string;
    read: boolean;
}

export interface Ebook {
  id: number;
  title: string;
  description: string;
  coverImageUrl: string;
  pdfUrl: string;
}

export interface LearningVideo {
  id: number;
  title: string;
  description: string;
  embedUrl: string; 
  thumbnailUrl: string;
}
