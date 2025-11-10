
import React from 'react';
import { INDUSTRIES } from '../constants';

const IndustriesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Serving a Spectrum of Industries</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-text">
          Our versatile AI platform is engineered to address the unique safety and security challenges across various sectors.
        </p>
      </div>

      <div className="space-y-12">
        {INDUSTRIES.map((industry) => (
          <div key={industry.id} className="bg-brand-primary/10 rounded-lg shadow-xl overflow-hidden md:flex">
            <div className="md:w-1/3">
              <img src={industry.imageUrl} alt={industry.name} className="h-full w-full object-cover"/>
            </div>
            <div className="p-8 md:w-2/3">
              <h2 className="text-3xl font-bold text-brand-accent mb-3">{industry.name}</h2>
              <p className="text-brand-text mb-6">{industry.description}</p>
              <h4 className="font-semibold text-white mb-2">Relevant Solutions:</h4>
              <div className="flex flex-wrap gap-2">
                {industry.relatedProducts.map((prod, i) => (
                  <span key={i} className="bg-brand-secondary/50 text-white text-sm font-medium px-3 py-1 rounded-full">{prod}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IndustriesPage;
