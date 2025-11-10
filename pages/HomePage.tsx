
import React from 'react';
import type { Page } from '../types';
import { PRODUCTS } from '../constants';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-24 md:space-y-32">
      {/* Hero Section */}
      <section className="container mx-auto px-6 text-center pt-20 pb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          Pioneering a Safer Tomorrow with <span className="text-brand-accent">AI Vision</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-brand-text">
          Aluxim AI Labs leverages cutting-edge artificial intelligence to proactively detect hazards, protect your assets, and prevent accidents before they happen.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <button 
            onClick={() => onNavigate('Products')}
            className="bg-brand-accent text-brand-dark font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105"
          >
            Explore Our Products
          </button>
          <button 
            onClick={() => onNavigate('Contact')}
            className="bg-brand-secondary text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105"
          >
            Contact Sales
          </button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Core Safety Solutions</h2>
          <p className="mt-4 max-w-2xl mx-auto text-brand-text">
            A glimpse into our suite of AI-powered products designed for modern industrial and urban challenges.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.slice(0, 3).map((product) => (
            <div key={product.id} className="bg-brand-primary/20 rounded-lg border border-brand-secondary/30 shadow-lg hover:shadow-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              <img src={product.imageUrl} alt={product.title} className="w-full h-48 object-cover"/>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{product.title}</h3>
                <p className="text-brand-text mt-2">{product.description}</p>
                <button onClick={() => onNavigate('Products')} className="mt-6 text-brand-accent font-semibold hover:text-white">Learn More &rarr;</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-brand-primary/10 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">The Aluxim AI Advantage</h2>
            <p className="mt-4 max-w-2xl mx-auto text-brand-text">
              We provide more than just technology; we deliver peace of mind.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div className="p-4">
              <h3 className="text-2xl font-bold text-brand-accent">Proactive Detection</h3>
              <p className="mt-2 text-brand-text">Our AI identifies potential risks in real-time, shifting safety from reactive to preventive.</p>
            </div>
            <div className="p-4">
              <h3 className="text-2xl font-bold text-brand-accent">Seamless Integration</h3>
              <p className="mt-2 text-brand-text">Easily deploy our solutions with your existing camera systems and infrastructure.</p>
            </div>
            <div className="p-4">
              <h3 className="text-2xl font-bold text-brand-accent">Actionable Insights</h3>
              <p className="mt-2 text-brand-text">Gain valuable data on safety trends to inform training and operational improvements.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
