import React from 'react';
import { Command, Check, ArrowLeft } from 'lucide-react';
import { ScrollReveal } from '../ScrollReveal';

export const SignUpPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="min-h-screen flex bg-white">
        {/* Left Form Side */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24 relative">
             {/* Back Button */}
            <button 
                onClick={() => onNavigate('home')}
                className="absolute top-8 left-8 flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
            </button>

            <ScrollReveal animation="fade-in">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                     <div className="flex items-center gap-2 mb-10 cursor-pointer" onClick={() => onNavigate('home')}>
                        <Command className="h-8 w-8 text-brand-green" />
                        <span className="font-bold text-2xl text-brand-dark">Sociora</span>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Create account</h2>
                    <p className="text-sm text-gray-500 mb-8">
                        Start your 14-day free trial. No credit card required.
                    </p>

                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-black focus:ring-0 outline-none transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-black focus:ring-0 outline-none transition-colors" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                            <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-black focus:ring-0 outline-none transition-colors" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input type="password" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-black focus:ring-0 outline-none transition-colors" />
                        </div>

                        <button type="button" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#1a2e1a] hover:bg-black transition-colors mt-6">
                            Create Account
                        </button>
                    </form>

                     <div className="mt-6 text-center text-sm text-gray-500">
                        Already have an account? <button onClick={() => onNavigate('login')} className="font-semibold text-brand-green hover:text-black">Sign in</button>
                    </div>
                </div>
            </ScrollReveal>
        </div>

        {/* Right Info Side */}
        <div className="hidden lg:flex flex-1 bg-[#1a2e1a] flex-col justify-center px-20 text-white relative overflow-hidden">
             <div className="relative z-10 max-w-lg">
                <h2 className="text-4xl font-bold mb-8">Everything you need to grow your social presence.</h2>
                <div className="space-y-6">
                    {['Unlimited scheduled posts', 'Advanced analytics & reporting', 'Team collaboration tools', 'AI content generation'].map(item => (
                        <div key={item} className="flex items-center gap-4">
                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                                <Check size={14} className="text-green-400" />
                            </div>
                            <span className="text-lg text-gray-200">{item}</span>
                        </div>
                    ))}
                </div>
             </div>
             {/* Abstract circles */}
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
             <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-green-500/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        </div>
    </div>
  );
};