import React from 'react';
import { PRODUCTS } from '../constants';

const ProductsPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold font-display text-dark">Our AI Product Suite</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-text">
          Comprehensive AI-powered solutions designed to create safer, smarter, and more efficient environments.
        </p>
      </div>

      <div className="space-y-16">
        {PRODUCTS.map((product, index) => (
          <div key={product.id} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}>
            <div className="md:w-1/2">
              <img src={product.imageUrl} alt={product.title} className="rounded-lg shadow-xl object-cover w-full h-80"/>
            </div>
            <div className="md:w-1/2">
              <div className="flex items-center gap-4 mb-3">
                <product.icon className="w-8 h-8 text-primary flex-shrink-0" />
                <h2 className="text-3xl font-bold font-display text-dark">{product.title}</h2>
              </div>
              <p className="text-text mb-6">{product.description}</p>
              
              <div className="mb-4">
                <h4 className="font-semibold font-display text-dark mb-2">Key Features:</h4>
                <ul className="list-disc list-inside text-text space-y-1">
                  {product.keyFeatures.map((feature, i) => <li key={i}>{feature}</li>)}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold font-display text-dark mb-2">Use Cases:</h4>
                <div className="flex flex-wrap gap-2">
                  {product.useCases.map((useCase, i) => (
                    <span key={i} className="bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full">{useCase}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;