import React from 'react';
import { Command, ArrowLeft } from 'lucide-react';
import { ScrollReveal } from '../ScrollReveal';

export const LoginPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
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

                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h2>
                    <p className="text-sm text-gray-500 mb-8">
                        Please enter your details to access your dashboard.
                    </p>

                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                            <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-black focus:ring-0 outline-none transition-colors" placeholder="you@company.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input type="password" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-black focus:ring-0 outline-none transition-colors" placeholder="••••••••" />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input id="remember-me" type="checkbox" className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded" />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">Remember me</label>
                            </div>
                            <div className="text-sm">
                                <button type="button" onClick={() => onNavigate('forgot-password')} className="font-medium text-brand-green hover:text-black">Forgot password?</button>
                            </div>
                        </div>

                        <button type="button" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#1a2e1a] hover:bg-black transition-colors">
                            Sign in
                        </button>
                    </form>

                     <div className="mt-6 text-center text-sm text-gray-500">
                        Don't have an account? <button onClick={() => onNavigate('signup')} className="font-semibold text-brand-green hover:text-black">Sign up for free</button>
                    </div>
                </div>
            </ScrollReveal>
        </div>

        {/* Right Image Side */}
        <div className="hidden lg:block relative w-0 flex-1 bg-gray-50">
            <img className="absolute inset-0 h-full w-full object-cover" src="https://picsum.photos/1000/1000?nature,dark" alt="Background" />
            <div className="absolute inset-0 bg-[#1a2e1a]/20 mix-blend-multiply"></div>
            <div className="absolute bottom-10 left-10 text-white p-10">
                <blockquote className="text-2xl font-serif italic mb-4">
                    "Sociora transformed how we manage our social media. It's simply beautiful."
                </blockquote>
                <p className="font-bold">Sarah Jenks</p>
                <p className="text-sm opacity-80">CMO at TechFlow</p>
            </div>
        </div>
    </div>
  );
};