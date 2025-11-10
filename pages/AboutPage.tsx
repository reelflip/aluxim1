import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 space-y-20">
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Our Mission: Engineering a Safer World</h1>
        <p className="mt-6 text-lg md:text-xl text-brand-text leading-relaxed">
          At Aluxim AI Labs, we believe that true innovation begins with safety. Our mission is to harness the power of Artificial Intelligence to create technologies that see, sense, and respond to risks — often before humans can.
        </p>
      </div>

      {/* Main Content Sections */}
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Specialization Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-brand-accent mb-4">What We Do</h2>
          <p className="text-brand-text text-lg leading-relaxed">
            We specialize in AI-driven hazard detection, workplace safety monitoring, and intelligent vision systems that empower industries to operate smarter and safer. From factories to smart cities, our solutions continuously analyze environments in real-time, detect potential threats, and trigger instant alerts that prevent costly or life-threatening incidents.
          </p>
        </div>

        {/* Technical Expertise Section */}
        <div className="bg-brand-primary/10 p-8 rounded-lg border border-brand-secondary/20">
          <h2 className="text-3xl font-bold text-brand-accent mb-4 text-center">Deep Technical Expertise</h2>
          <p className="text-brand-text text-lg leading-relaxed mb-4">
            Our core strength lies in deep technical expertise — blending computer vision, deep learning, and embedded AI optimization to deliver products that are not only powerful but also scalable and efficient. Whether deployed on edge devices, cloud platforms, or hybrid infrastructures, our systems are designed for low-latency, high-reliability, and adaptability to dynamic conditions.
          </p>
        </div>
        
        {/* Team Section */}
        <div className="md:flex md:items-center md:gap-12">
           <div className="md:w-1/2 mb-8 md:mb-0">
            <img src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2070&auto=format&fit=crop" alt="Our team collaborating" className="rounded-lg shadow-xl" />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-brand-accent mb-4">A Vision-Driven Team</h2>
            <p className="text-brand-text text-lg leading-relaxed">
              Behind every product is a multidisciplinary team of AI researchers, embedded engineers, and system architects who share a common vision — to make safety intelligent and autonomous. Our approach integrates cutting-edge neural network architectures, sensor fusion, and real-time data analytics, ensuring that our models perform robustly across diverse real-world scenarios.
            </p>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-brand-accent mb-4">Our Leadership</h2>
          <p className="text-brand-text text-lg leading-relaxed max-w-3xl mx-auto">
            The leadership team at Aluxim Tech is guided by a founder with over two decades of experience in AI, embedded systems, and safety innovation. With a clear vision to make technology both intelligent and protective, the team blends deep technical insight with a passion for creating real-world impact.
          </p>
        </div>

        {/* Vision Section */}
        <div className="text-center pt-8 border-t border-brand-secondary/30">
          <h2 className="text-3xl font-bold text-brand-accent mb-4">Our Vision for the Future</h2>
          <div className="text-brand-text text-lg italic max-w-3xl mx-auto leading-relaxed space-y-4">
            <p>
              At Aluxim AI Labs, we are not just building software — we are building trust in technology. Our goal is to help industries move from reactive safety protocols to predictive intelligence systems, where AI actively prevents risks rather than merely responding to them.
            </p>
            <p>
              By merging innovation with responsibility, we aim to redefine how the world perceives hazard prevention and workplace safety, shaping a future where every environment becomes aware, adaptive, and secure.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;