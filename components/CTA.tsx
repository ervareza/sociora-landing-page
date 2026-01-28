import React, { useState } from 'react';
import { ArrowUpRight, Plus, Rocket, Minus } from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-200 py-4 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            <div className="flex justify-between items-center">
                <h4 className="text-sm font-medium text-gray-900">{question}</h4>
                {isOpen ? <Minus className="w-4 h-4 text-gray-400" /> : <Plus className="w-4 h-4 text-gray-400" />}
            </div>
            {isOpen && <p className="text-xs text-gray-500 mt-2 leading-relaxed">{answer}</p>}
        </div>
    )
}

export const CTA = () => {
  return (
    <section className="bg-[#F3F5F7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        
        {/* FAQ Preview */}
        <div className="max-w-2xl mx-auto mb-24">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-white mb-6">
                <span className="text-[10px] font-semibold text-gray-500 uppercase">User Success Voices</span>
             </div>
             <h2 className="text-3xl font-semibold text-gray-900 mb-8">
                Trusted by Modern<br/>
                Social <span className="font-serif italic font-normal">Marketing Teams</span>
             </h2>

             <div className="bg-white rounded-2xl p-6 shadow-sm">
                 <FAQItem 
                    question="Is this tool suitable for teams or agencies?"
                    answer="Absolutely! Sociora is built for collaboration, allowing you to manage multiple brands and team members from a single dashboard."
                 />
                 <FAQItem 
                    question="Can multiple team members work together?"
                    answer="Yes, you can invite unlimited team members and assign specific roles and permissions to each user."
                 />
                 <FAQItem 
                    question="Which social media platforms are supported?"
                    answer="We support all major platforms including Instagram, Facebook, Twitter, LinkedIn, TikTok, and Pinterest."
                 />
             </div>
        </div>


        {/* Main CTA */}
        <div className="text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white shadow-sm mb-6">
                 <Rocket className="w-3.5 h-3.5 text-gray-600" />
                 <span className="text-xs font-medium text-gray-600 uppercase">Boost Social Presence</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-semibold text-gray-900 mb-6 tracking-tight">
                Start Growing on <span className="font-serif italic font-normal">Social<br/>Media</span> Today
            </h2>
            <p className="text-gray-500 mb-10 max-w-lg mx-auto">
                Join thousands of marketers using Sociora to plan smarter and grow faster.
            </p>
            
            <button className="inline-flex items-center gap-2 bg-[#1a2e1a] text-white px-8 py-4 rounded-lg text-sm font-medium hover:bg-black transition-all shadow-xl hover:scale-105 duration-300">
                Get Started Free
                <ArrowUpRight className="w-4 h-4" />
            </button>
        </div>
      </div>
      
      {/* Background Landscape Footer */}
      <div className="absolute bottom-0 left-0 right-0 h-96 z-0 overflow-hidden pointer-events-none">
           <div className="w-full h-full bg-[url('https://picsum.photos/1920/800?hills')] bg-cover bg-bottom opacity-50 mix-blend-overlay grayscale-[30%]"></div>
           <div className="absolute inset-0 bg-gradient-to-t from-[#F3F5F7]/20 to-[#F3F5F7]"></div>
      </div>
    </section>
  );
};