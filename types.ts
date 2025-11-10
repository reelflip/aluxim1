// Fix: A full import of React (not type-only) is required to make the global JSX namespace available.
import React from 'react';

export interface Product {
  id: string;
  title: string;
  description: string;
  // Fix: Replaced JSX.Element with React.ReactElement to avoid JSX namespace error in a .ts file.
  icon: (props: React.ComponentProps<'svg'>) => React.ReactElement;
  keyFeatures: string[];
  useCases: string[];
  imageUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  // Fix: Replaced JSX.Element with React.ReactElement to avoid JSX namespace error in a .ts file.
  icon: (props: React.ComponentProps<'svg'>) => React.ReactElement;
}

export interface Industry {
  id:string;
  name: string;
  description: string;
  imageUrl: string;
  relatedProducts: string[];
}

export interface Job {
  id: string;
  title: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  content: { type: 'heading' | 'paragraph'; text: string }[];
}

export type Page = 'Home' | 'Products' | 'Services' | 'Industries' | 'About' | 'Careers' | 'Contact' | 'Blog';