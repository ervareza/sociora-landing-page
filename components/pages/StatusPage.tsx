import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

export const StatusPage = () => {
  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal>
            <div className="flex items-center justify-between mb-12 p-6 bg-green-50 border border-green-100 rounded-2xl">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                        <CheckCircle2 size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">All Systems Operational</h1>
                        <p className="text-sm text-gray-500">Last updated: Today, 10:42 AM</p>
                    </div>
                </div>
                <div className="hidden md:block">
                     <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide">99.99% Uptime</span>
                </div>
            </div>

            <div className="space-y-4">
                {['API', 'Dashboard', 'Scheduled Posts', 'Third-Party Integrations', 'Website'].map((sys, i) => (
                    <div key={i} className="flex justify-between items-center p-4 border-b border-gray-100">
                        <span className="font-medium text-gray-800">{sys}</span>
                        <span className="text-sm text-green-600 font-medium flex items-center gap-2">
                             Operational <CheckCircle2 size={16} />
                        </span>
                    </div>
                ))}
            </div>

            <div className="mt-16">
                <h3 className="font-bold text-lg mb-6">Past Incidents</h3>
                <div className="space-y-6">
                    <div className="border-l-4 border-yellow-400 pl-4 py-1">
                        <p className="text-sm text-gray-500 mb-1">Feb 14, 2024</p>
                        <h4 className="font-bold text-gray-800">Minor delay in post scheduling</h4>
                        <p className="text-sm text-gray-600 mt-1">Resolved within 15 minutes. No posts were lost.</p>
                    </div>
                     <div className="border-l-4 border-green-500 pl-4 py-1">
                        <p className="text-sm text-gray-500 mb-1">Jan 20, 2024</p>
                        <h4 className="font-bold text-gray-800">Scheduled Maintenance</h4>
                        <p className="text-sm text-gray-600 mt-1">Completed successfully.</p>
                    </div>
                </div>
            </div>
        </ScrollReveal>
      </div>
    </div>
  );
};