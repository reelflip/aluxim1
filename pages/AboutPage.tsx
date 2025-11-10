
import React from 'react';

const leadershipImages = [
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2070&auto=format&fit=crop',
];

const AboutPage: React.FC = () => {
  return (
    <div className="space-y-24">
      {/* Mission Section */}
      <section className="container mx-auto px-6 pt-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">About Aluxim AI Labs</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-text">
          We are a team of engineers, data scientists, and industry experts dedicated to making the world a safer place through the power of artificial intelligence.
        </p>
        <div className="mt-12 max-w-4xl mx-auto bg-brand-primary/20 p-8 rounded-lg border border-brand-secondary/30">
          <h2 className="text-3xl font-bold text-brand-accent">Our Mission</h2>
          <p className="mt-4 text-xl text-white italic">
            "To eliminate workplace and public space accidents through intelligent, proactive hazard detection, creating a future where safety is not just a protocol, but a guarantee."
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Leadership</h2>
          <p className="mt-4 max-w-3xl mx-auto text-brand-text text-lg">
            Our leadership team has more than two decades of experience in artificial intelligence and enterprise software. This deep expertise is the driving force behind our mission to create a safer, smarter future.
          </p>
        </div>
         <div className="flex justify-center gap-8 md:gap-16">
          {leadershipImages.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Leadership team member ${index + 1}`}
              className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-brand-secondary/50 shadow-lg"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
