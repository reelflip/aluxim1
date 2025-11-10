import React, { useState } from 'react';
import { JOBS } from '../constants';
import { ChevronDownIcon } from '../components/Icons';

const CareersPage: React.FC = () => {
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

  const handleToggle = (jobId: string) => {
    setExpandedJobId(expandedJobId === jobId ? null : jobId);
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold font-display text-dark">Join Our Team</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-text">
          Help us build the future of safety. We're looking for passionate, innovative individuals to join our mission.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {JOBS.map((job) => {
          const isExpanded = expandedJobId === job.id;
          return (
            <div key={job.id} className="bg-white rounded-lg border border-border hover:border-primary/50 transition-all duration-300">
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                aria-controls={`job-details-${job.id}`}
                onClick={() => handleToggle(job.id)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleToggle(job.id)}
                className="p-6 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg"
              >
                <div className="flex justify-between items-start flex-col sm:flex-row gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-display text-primary">{job.title}</h2>
                    <div className="flex items-center gap-4 mt-1 text-text">
                      <span>{job.location}</span>
                      <span>&bull;</span>
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <button 
                        onClick={(e) => e.stopPropagation()}
                        className="bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-primary/90 transition-all duration-300 whitespace-nowrap"
                    >
                        Apply Now
                    </button>
                    <ChevronDownIcon className={`w-6 h-6 text-gray-500 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                  </div>
                </div>
                <p className={`mt-4 text-text transition-all duration-300 ${isExpanded ? 'opacity-0 h-0 invisible' : 'opacity-100'}`}>{job.description}</p>
              </div>

              <div
                id={`job-details-${job.id}`}
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[1000px]' : 'max-h-0'}`}
              >
                <div className="px-6 pb-6">
                  <div className="border-t border-border pt-4">
                    <div className="mt-0">
                      <h3 className="text-lg font-semibold font-display text-dark mb-2">Responsibilities</h3>
                      <ul className="list-disc list-inside space-y-1 text-text">
                        {job.responsibilities.map((item, index) => <li key={index}>{item}</li>)}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <h3 className="text-lg font-semibold font-display text-dark mb-2">Qualifications</h3>
                      <ul className="list-disc list-inside space-y-1 text-text">
                        {job.qualifications.map((item, index) => <li key={index}>{item}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CareersPage;