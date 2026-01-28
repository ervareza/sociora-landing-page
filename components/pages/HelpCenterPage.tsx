import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { Search, Book, Shield, Zap, Layout, Settings, ArrowRight } from 'lucide-react';

export const HelpCenterPage = () => {
  return (
    <div className="min-h-screen bg-[#F3F5F7] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Search */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <ScrollReveal>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">How can we help you?</h1>
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="Search for articles..." 
                    className="w-full px-6 py-4 pl-12 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-0 outline-none shadow-sm"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </ScrollReveal>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
                { title: "Getting Started", icon: Zap, desc: "Account setup, onboarding, and basics." },
                { title: "Account & Billing", icon: Settings, desc: "Manage subscription, invoices, and profile." },
                { title: "Dashboard Guide", icon: Layout, desc: "Navigating your analytics and reports." },
                { title: "Privacy & Security", icon: Shield, desc: "2FA, data protection, and compliance." },
                { title: "API Documentation", icon: Book, desc: "For developers and custom integrations." },
                { title: "Troubleshooting", icon: Search, desc: "Common issues and error messages." },
            ].map((cat, i) => (
                <ScrollReveal key={i} delay={i * 50}>
                    <div className="bg-white p-6 rounded-2xl hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
                                <cat.icon size={20} />
                            </div>
                            <h3 className="font-bold text-gray-900">{cat.title}</h3>
                        </div>
                        <p className="text-sm text-gray-500">{cat.desc}</p>
                    </div>
                </ScrollReveal>
            ))}
        </div>

        {/* Popular Articles */}
        <div className="mt-16 bg-white rounded-3xl p-8">
            <h3 className="font-bold text-lg mb-6">Popular Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['How to connect Instagram Business Account', 'Understanding your Engagement Rate', 'Inviting team members', 'Exporting PDF reports'].map((article, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                        <span className="text-sm font-medium text-gray-700">{article}</span>
                        <ArrowRight size={16} className="text-gray-400" />
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};