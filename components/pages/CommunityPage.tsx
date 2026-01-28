import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { MessageCircle, Users, Heart, Award } from 'lucide-react';

export const CommunityPage = () => {
  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
             <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-700">
                 <Users size={32} />
             </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Sociora Community</h1>
            <p className="text-lg text-gray-500">
              Connect with thousands of marketers, creators, and agency owners. Share tips, ask questions, and grow together.
            </p>
            <div className="mt-8 flex justify-center gap-4">
                <button className="bg-[#1a2e1a] text-white px-6 py-3 rounded-lg font-medium hover:bg-black transition-all">Join Discord</button>
                <button className="bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-all">Browse Forum</button>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { title: "Ask Questions", desc: "Stuck on a strategy? Ask the community and get answers from pros.", icon: MessageCircle },
                { title: "Share Success", desc: "Showcase your wins and inspire others with your growth stories.", icon: Award },
                { title: "Weekly Events", desc: "Join our weekly AMAs, webinars, and live teardowns.", icon: Heart },
            ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                    <div className="p-8 border border-gray-100 rounded-2xl bg-gray-50 text-center hover:bg-white hover:shadow-lg transition-all">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm text-gray-800">
                            <item.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                </ScrollReveal>
            ))}
        </div>
      </div>
    </div>
  );
};