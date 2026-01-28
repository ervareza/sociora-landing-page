import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { Check, Zap, Calendar, BarChart, Users, Globe, Shield, Smartphone } from 'lucide-react';

export const FeaturesPage = () => {
  return (
    <div className="bg-white min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <ScrollReveal animation="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Powerful Features for <br />
              <span className="font-serif italic font-normal text-brand-green">Modern Growth</span>
            </h1>
            <p className="text-lg text-gray-500">
              Discover the toolkit that powers the world's fastest-growing brands. From scheduling to deep analytics, we have you covered.
            </p>
          </ScrollReveal>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
                { icon: Calendar, title: "Smart Scheduling", desc: "Drag and drop content calendar with AI-powered best time predictions." },
                { icon: BarChart, title: "Deep Analytics", desc: "Measure performance across all channels in a single, unified dashboard." },
                { icon: Users, title: "Team Collaboration", desc: "Assign roles, approve posts, and comment internally without leaving the app." },
                { icon: Zap, title: "AI Content Writer", desc: "Generate captions, hashtags, and ideas instantly with our built-in AI." },
                { icon: Globe, title: "Global Publishing", desc: "Publish to Instagram, TikTok, LinkedIn, Twitter, and Facebook simultaneously." },
                { icon: Shield, title: "Enterprise Security", desc: "SSO, 2FA, and custom permission levels to keep your brand safe." },
            ].map((feature, index) => (
                <ScrollReveal key={index} delay={index * 100} animation="fade-up">
                    <div className="p-8 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 bg-white group h-full">
                        <div className="w-12 h-12 bg-[#F3F5F7] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#1a2e1a] transition-colors duration-300">
                            <feature.icon className="w-6 h-6 text-gray-700 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                        <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
                    </div>
                </ScrollReveal>
            ))}
        </div>

        {/* Integration Section */}
        <div className="mt-32">
            <ScrollReveal>
                <div className="bg-[#1a2e1a] rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Integrates with everything you use</h2>
                        <p className="text-white/70 mb-10">Connect Sociora with your favorite design tools, CRMs, and cloud storage.</p>
                        <div className="flex flex-wrap justify-center gap-4">
                             {['Canva', 'Slack', 'Dropbox', 'Drive', 'Figma', 'Shopify'].map((tool) => (
                                 <span key={tool} className="px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-medium hover:bg-white/20 transition-colors">
                                     {tool}
                                 </span>
                             ))}
                        </div>
                    </div>
                    {/* Abstract circles */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                </div>
            </ScrollReveal>
        </div>
      </div>
    </div>
  );
};