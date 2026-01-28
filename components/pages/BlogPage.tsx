import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { Calendar, ArrowRight } from 'lucide-react';

export const BlogPage = () => {
  const posts = [
    { title: "10 Social Media Trends to Watch in 2024", cat: "Strategy", date: "Mar 15, 2024", img: "https://picsum.photos/600/400?tech" },
    { title: "How to Build a Consistent Brand Voice", cat: "Branding", date: "Mar 12, 2024", img: "https://picsum.photos/600/400?art" },
    { title: "The Ultimate Guide to Instagram Reels", cat: "Guides", date: "Mar 10, 2024", img: "https://picsum.photos/600/400?mobile" },
    { title: "Measuring ROI on TikTok Campaigns", cat: "Analytics", date: "Mar 05, 2024", img: "https://picsum.photos/600/400?chart" },
    { title: "Collaboration Tools for Remote Teams", cat: "Productivity", date: "Feb 28, 2024", img: "https://picsum.photos/600/400?team" },
    { title: "Why Micro-Influencers are Taking Over", cat: "Marketing", date: "Feb 20, 2024", img: "https://picsum.photos/600/400?people" },
  ];

  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Latest Insights</h1>
            <p className="text-lg text-gray-500">Tips, strategies, and news from the Sociora team.</p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
                <ScrollReveal key={i} delay={i * 50}>
                    <div className="group cursor-pointer">
                        <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/3]">
                            <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wide">
                                {post.cat}
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                            <Calendar size={12} />
                            {post.date}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-green transition-colors">
                            {post.title}
                        </h3>
                        <div className="flex items-center text-brand-green text-sm font-semibold gap-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                            Read Article <ArrowRight size={14} />
                        </div>
                    </div>
                </ScrollReveal>
            ))}
        </div>
      </div>
    </div>
  );
};