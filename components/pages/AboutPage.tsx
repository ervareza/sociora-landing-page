import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { Users, Target, Heart, Award } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              We're Building the Future of <br />
              <span className="font-serif italic font-normal text-brand-green">Social Connection</span>
            </h1>
            <p className="text-lg text-gray-500">
              Sociora was founded with a simple mission: to help brands tell their stories authentically and efficiently in a noisy digital world.
            </p>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 border-y border-gray-100 py-12">
            {[
                { num: "2019", label: "Founded" },
                { num: "100K+", label: "Users Worldwide" },
                { num: "50+", label: "Team Members" },
                { num: "4.9/5", label: "User Rating" }
            ].map((stat, i) => (
                <ScrollReveal key={i} delay={i*100} className="text-center">
                    <h3 className="text-3xl font-bold text-brand-green mb-1">{stat.num}</h3>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                </ScrollReveal>
            ))}
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <ScrollReveal>
                <img src="https://picsum.photos/800/600?office" alt="Our Office" className="rounded-3xl shadow-xl w-full" />
            </ScrollReveal>
            <div className="space-y-8">
                {[
                    { icon: Target, title: "Our Mission", desc: "To empower every creator and business with the tools they need to grow their audience." },
                    { icon: Heart, title: "Our Values", desc: "We believe in transparency, user-centric design, and continuous innovation." },
                    { icon: Users, title: "Our Culture", desc: "We are a remote-first team of diverse thinkers, creators, and builders." }
                ].map((item, i) => (
                    <ScrollReveal key={i} delay={i*100} className="flex gap-4">
                        <div className="w-12 h-12 bg-[#F3F5F7] rounded-xl flex items-center justify-center shrink-0">
                            <item.icon className="w-6 h-6 text-brand-green" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                            <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};