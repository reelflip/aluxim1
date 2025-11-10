
import React from 'react';
import { JOBS } from '../constants';

const CareersPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Join Our Team</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-text">
          Help us build the future of safety. We're looking for passionate, innovative individuals to join our mission.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {JOBS.map((job) => (
          <div key={job.id} className="bg-brand-primary/20 p-6 rounded-lg border border-brand-secondary/30 hover:border-brand-accent/50 transition-colors duration-300">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-brand-accent">{job.title}</h2>
                <div className="flex items-center gap-4 mt-1 text-brand-text">
                  <span>{job.location}</span>
                  <span>&bull;</span>
                  <span>{job.type}</span>
                </div>
              </div>
              <button className="bg-brand-accent text-brand-dark font-bold py-2 px-6 rounded-full hover:bg-opacity-80 transition-all duration-300 whitespace-nowrap">
                Apply Now
              </button>
            </div>
            <p className="mt-4 text-brand-text">{job.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareersPage;
