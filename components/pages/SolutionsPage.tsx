import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { ArrowRight, Briefcase, User, Store } from 'lucide-react';

export const SolutionsPage = () => {
  return (
    <div className="min-h-screen bg-[#F3F5F7] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
             <ScrollReveal>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Solutions for Every <br/>
                    <span className="font-serif italic font-normal">Scale & Industry</span>
                </h1>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                    Whether you are a solo creator or a global agency, Sociora adapts to your workflow.
                </p>
             </ScrollReveal>
        </div>

        <div className="space-y-12">
            {[
                {
                    title: "For Agencies",
                    desc: "Manage multiple clients from one dashboard. White-label reports, approval workflows, and client portals.",
                    icon: Briefcase,
                    image: "https://picsum.photos/600/400?office",
                    tags: ["Client Portal", "White-label Reports", "Team Roles"]
                },
                {
                    title: "For Creators",
                    desc: "Grow your personal brand with consistent posting, hashtag research, and engagement tools.",
                    icon: User,
                    image: "https://picsum.photos/600/400?creator",
                    tags: ["Media Kit", "Link in Bio", "Collab Tools"]
                },
                {
                    title: "For Small Business",
                    desc: "Turn followers into customers. Schedule product launches and track ROI directly.",
                    icon: Store,
                    image: "https://picsum.photos/600/400?shop",
                    tags: ["Shop Integration", "Auto-Reply", "Local SEO"]
                }
            ].map((item, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                    <div className={`flex flex-col md:flex-row items-center gap-12 bg-white p-8 md:p-12 rounded-3xl shadow-sm ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="flex-1">
                            <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-6 text-gray-800">
                                <item.icon size={28} />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">{item.title}</h2>
                            <p className="text-gray-500 mb-8 leading-relaxed text-lg">{item.desc}</p>
                            
                            <div className="flex flex-wrap gap-3 mb-8">
                                {item.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-xs font-semibold text-gray-600 uppercase tracking-wide">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <button className="flex items-center gap-2 text-brand-green font-semibold hover:gap-4 transition-all">
                                Learn more <ArrowRight size={18} />
                            </button>
                        </div>
                        <div className="flex-1 w-full">
                            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl relative group">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            ))}
        </div>
      </div>
    </div>
  );
};