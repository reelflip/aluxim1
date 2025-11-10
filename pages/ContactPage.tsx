
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Get in Touch</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-text">
          Whether you have a question, a project proposal, or just want to learn more, we'd love to hear from you.
        </p>
      </div>

      <div className="max-w-4xl mx-auto md:grid md:grid-cols-2 gap-12 bg-brand-primary/10 p-8 rounded-lg border border-brand-secondary/20">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
          <p className="text-brand-text mb-2"><span className="font-semibold text-brand-accent">Sales:</span> sales@aluxim.ai</p>
          <p className="text-brand-text mb-2"><span className="font-semibold text-brand-accent">Support:</span> support@aluxim.ai</p>
          <p className="text-brand-text mb-6"><span className="font-semibold text-brand-accent">Phone:</span> +1 (555) 123-4567</p>
          
          <h3 className="text-xl font-bold text-white mb-2">Our Office</h3>
          <p className="text-brand-text">123 Tech Avenue</p>
          <p className="text-brand-text">Innovation City, 10101</p>
        </div>
        
        {submitted ? (
          <div className="flex items-center justify-center h-full bg-brand-secondary/20 rounded-lg p-8 text-center">
            <div>
              <h3 className="text-2xl font-bold text-brand-accent">Thank you!</h3>
              <p className="mt-2 text-white">Your message has been sent. We'll get back to you shortly.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-brand-text">Full Name</label>
              <input type="text" id="name" required className="mt-1 block w-full bg-brand-dark/50 border-brand-secondary/50 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-accent focus:border-brand-accent" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-brand-text">Email</label>
              <input type="email" id="email" required className="mt-1 block w-full bg-brand-dark/50 border-brand-secondary/50 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-accent focus:border-brand-accent" />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-brand-text">Subject</label>
              <input type="text" id="subject" required className="mt-1 block w-full bg-brand-dark/50 border-brand-secondary/50 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-accent focus:border-brand-accent" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-brand-text">Message</label>
              <textarea id="message" rows={4} required className="mt-1 block w-full bg-brand-dark/50 border-brand-secondary/50 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-accent focus:border-brand-accent"></textarea>
            </div>
            <button type="submit" className="w-full bg-brand-accent text-brand-dark font-bold py-3 px-6 rounded-full hover:bg-opacity-80 transition-all duration-300">
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactPage;
