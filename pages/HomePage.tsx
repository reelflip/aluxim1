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
        <h1 className="text-4xl md:text-6xl font-extrabold font-display text-dark leading-tight">
          Empowering a Safer, Smarter World with <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">AI</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-text">
          Revolutionizing safety with intelligent vision systems that detect, predict, and prevent hazards — in real time.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => onNavigate('Products')}
            className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
          >
            Explore Solutions
          </button>
          <button 
            onClick={() => onNavigate('Contact')}
            className="bg-dark text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
          >
            Request a Demo
          </button>
        </div>
      </section>

      {/* About Us Section */}
      <section className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-dark">We Build Technology That Protects</h2>
            <div className="mt-6 text-text text-lg space-y-4 leading-relaxed">
              <p>
                At Aluxim Tech, we develop AI-powered hazard and safety detection systems that bring awareness, automation, and intelligence to workplaces, factories, and public spaces.
              </p>
              <p>
                Our AI models are trained to identify risks — from fire and smoke to unsafe behaviors and equipment malfunctions — long before they become threats. Built on years of expertise in computer vision, embedded AI, and system-level optimization, our products deliver real-time safety intelligence on the edge or in the cloud.
              </p>
               <p>
                We combine innovation and reliability to help industries achieve zero-incident operations, improve compliance, and save lives.
              </p>
              <p className="font-semibold text-dark font-display">
                We don’t just detect danger — we prevent it.
              </p>
            </div>
        </div>
      </section>

      {/* Products & Solutions Section */}
      <section className="bg-light py-20 mt-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-dark">Our Products & Solutions</h2>
            <p className="mt-4 max-w-2xl mx-auto text-text">
              A suite of AI-powered systems designed for comprehensive safety and operational intelligence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {PRODUCTS.slice(0, 4).map((product) => (
              <div key={product.id} className="bg-white rounded-lg border border-border shadow-md hover:shadow-xl hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2 flex flex-col overflow-hidden group">
                <div className="overflow-hidden h-56">
                  <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 mb-3">
                    <product.icon className="w-8 h-8 text-primary flex-shrink-0" />
                    <h3 className="text-xl font-bold font-display text-dark">{product.title}</h3>
                  </div>
                  <p className="text-text text-sm flex-grow">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
           <div className="text-center mt-16">
              <button
                  onClick={() => onNavigate('Products')}
                  className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
              >
                  View All Products
              </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;