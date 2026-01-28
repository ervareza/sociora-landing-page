import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { ArrowUpRight, MapPin, Clock } from 'lucide-react';

export const CareersPage = () => {
  return (
    <div className="min-h-screen bg-[#F3F5F7] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-white mb-6">
                <span className="text-xs font-semibold text-brand-green uppercase">We are hiring!</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Join our mission to <br />
              <span className="font-serif italic font-normal">Simplify Marketing</span>
            </h1>
            <p className="text-lg text-gray-500">
              Work with a passionate team of builders and creators. We are remote-first and value impact over hours.
            </p>
          </ScrollReveal>
        </div>

        {/* Job List */}
        <div className="space-y-4 max-w-4xl mx-auto">
            {[
                { title: "Senior Frontend Engineer", dept: "Engineering", loc: "Remote (US/EU)", type: "Full-time" },
                { title: "Product Designer", dept: "Design", loc: "Remote (Global)", type: "Full-time" },
                { title: "Marketing Manager", dept: "Marketing", loc: "London, UK", type: "Full-time" },
                { title: "Customer Success Lead", dept: "Operations", loc: "Remote (US)", type: "Full-time" },
                { title: "Backend Developer (Go)", dept: "Engineering", loc: "Remote (EU)", type: "Contract" },
            ].map((job, i) => (
                <ScrollReveal key={i} delay={i * 50}>
                    <div className="bg-white p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between hover:shadow-lg transition-all cursor-pointer group border border-transparent hover:border-gray-200">
                        <div className="mb-4 md:mb-0 text-center md:text-left">
                            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-green transition-colors">{job.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-500 justify-center md:justify-start">
                                <span className="flex items-center gap-1"><MapPin size={14}/> {job.loc}</span>
                                <span className="flex items-center gap-1"><Clock size={14}/> {job.type}</span>
                                <span className="px-2 py-0.5 bg-gray-100 rounded text-xs">{job.dept}</span>
                            </div>
                        </div>
                        <button className="px-6 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                            Apply Now
                        </button>
                    </div>
                </ScrollReveal>
            ))}
        </div>
      </div>
    </div>
  );
};