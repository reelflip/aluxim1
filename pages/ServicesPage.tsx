
import React from 'react';
import { SERVICES } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Professional Services & Support</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-text">
          We partner with you every step of the way to ensure successful implementation, adoption, and optimization of our AI solutions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {SERVICES.map((service) => (
          <div key={service.id} className="bg-brand-primary/20 p-8 rounded-lg border border-brand-secondary/30 shadow-lg hover:shadow-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <service.icon className="w-10 h-10 text-brand-accent" />
              <h2 className="text-2xl font-bold text-white">{service.title}</h2>
            </div>
            <p className="text-brand-text">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
