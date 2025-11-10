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

      <div className="max-w-4xl mx-auto bg-brand-primary/10 p-8 rounded-lg border border-brand-secondary/20">
        <div className="md:grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
            <p className="text-brand-text mb-2"><span className="font-semibold text-brand-accent">Email:</span> Aluxim.mail@gmail.com</p>
            <p className="text-brand-text mb-6"><span className="font-semibold text-brand-accent">Phone:</span> +91 9226030588</p>
            
            <h3 className="text-xl font-bold text-white mb-2">Our Office</h3>
            <p className="text-brand-text leading-tight">Aluxim Pvt Ltd,</p>
            <p className="text-brand-text leading-tight">705B, Suratwaaal Mark Plaza, Infotech Park (Hinjawadi),</p>
            <p className="text-brand-text leading-tight">Pune, Haveli, Maharashtra, India, 411057.</p>
          </div>
          
          {submitted ? (
            <div className="flex items-center justify-center h-full bg-brand-secondary/20 rounded-lg p-8 text-center mt-8 md:mt-0">
              <div>
                <h3 className="text-2xl font-bold text-brand-accent">Thank you!</h3>
                <p className="mt-2 text-white">Your message has been sent. We'll get back to you shortly.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 mt-8 md:mt-0">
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

        <div className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-4 text-center">Find Us Here</h2>
            <div className="rounded-lg overflow-hidden border-2 border-brand-secondary/30">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.029497042045!2d73.7405690749022!3d18.57217898252874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bbc13a1a5555%3A0x15a0c36b4e64f023!2sSuratwala%20Mark%20Plaza!5e0!3m2!1sen!2sus!4v1721321743684!5m2!1sen!2sus" 
                    className="w-full h-96"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Aluxim Pvt Ltd Office Location"
                  ></iframe>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;