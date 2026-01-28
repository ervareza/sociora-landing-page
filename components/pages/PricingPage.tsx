import React, { useState } from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { CheckCircle2 } from 'lucide-react';

export const PricingPage = () => {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-[#F3F5F7] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Simple, Transparent Pricing</h1>
                <p className="text-gray-500 mb-8">No hidden fees. Cancel at any time.</p>
                
                {/* Toggle */}
                <div className="inline-flex bg-white p-1 rounded-full border border-gray-200">
                    <button 
                        onClick={() => setAnnual(false)}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${!annual ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        Monthly
                    </button>
                    <button 
                         onClick={() => setAnnual(true)}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${annual ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        Yearly <span className="text-[10px] bg-green-500 text-white px-1.5 py-0.5 rounded ml-1">Save 20%</span>
                    </button>
                </div>
            </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { name: "Starter", price: annual ? 19 : 24, desc: "Perfect for individuals and solo creators.", features: ["5 Social Profiles", "1 User Seat", "Basic Analytics", "100 Scheduled Posts"] },
                { name: "Professional", price: annual ? 49 : 59, desc: "For growing brands and small teams.", popular: true, features: ["15 Social Profiles", "3 User Seats", "Advanced Analytics", "Unlimited Scheduling", "AI Writing Assistant"] },
                { name: "Agency", price: annual ? 99 : 119, desc: "Power for large teams and agencies.", features: ["50 Social Profiles", "10 User Seats", "White-label Reports", "Client Approval Workflows", "Priority Support"] }
            ].map((plan, i) => (
                <ScrollReveal key={i} delay={i * 100} className={`relative p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-2 ${plan.popular ? 'bg-[#1a2e1a] text-white border-transparent shadow-2xl' : 'bg-white border-gray-200 text-gray-900 hover:shadow-xl'}`}>
                    {plan.popular && (
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                            Most Popular
                        </div>
                    )}
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <p className={`text-sm mb-6 ${plan.popular ? 'text-gray-300' : 'text-gray-500'}`}>{plan.desc}</p>
                    <div className="flex items-baseline mb-8">
                        <span className="text-4xl font-bold">${plan.price}</span>
                        <span className={`text-sm ml-2 ${plan.popular ? 'text-gray-300' : 'text-gray-500'}`}>/mo</span>
                    </div>

                    <button className={`w-full py-3 rounded-xl font-bold mb-8 transition-colors ${plan.popular ? 'bg-white text-black hover:bg-gray-100' : 'bg-black text-white hover:bg-gray-800'}`}>
                        Get Started
                    </button>

                    <div className="space-y-4">
                        {plan.features.map((feat, k) => (
                            <div key={k} className="flex items-start gap-3 text-sm">
                                <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-green-400' : 'text-green-600'}`} />
                                <span className={plan.popular ? 'text-gray-200' : 'text-gray-600'}>{feat}</span>
                            </div>
                        ))}
                    </div>
                </ScrollReveal>
            ))}
        </div>

      </div>
    </div>
  );
};