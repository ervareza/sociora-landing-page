import React, { useState } from 'react';
import { Command, ArrowLeft, Mail } from 'lucide-react';
import { ScrollReveal } from '../ScrollReveal';

export const ForgotPasswordPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex bg-white">
        {/* Left Form Side */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24 relative">
             {/* Back Button */}
            <button 
                onClick={() => onNavigate('login')}
                className="absolute top-8 left-8 flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Login
            </button>

            <ScrollReveal animation="fade-in">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div className="flex items-center gap-2 mb-10 cursor-pointer" onClick={() => onNavigate('home')}>
                        <Command className="h-8 w-8 text-brand-green" />
                        <span className="font-bold text-2xl text-brand-dark">Sociora</span>
                    </div>

                    {!submitted ? (
                        <>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Reset Password</h2>
                            <p className="text-sm text-gray-500 mb-8">
                                Enter your email address and we'll send you a link to reset your password.
                            </p>

                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                                    <input type="email" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-black focus:ring-0 outline-none transition-colors" placeholder="you@company.com" />
                                </div>

                                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#1a2e1a] hover:bg-black transition-colors">
                                    Send Reset Link
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Mail className="w-8 h-8 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Check your email</h2>
                            <p className="text-sm text-gray-500 mb-8">
                                We have sent a password reset link to your email address. Please check your inbox and spam folder.
                            </p>
                            <button 
                                onClick={() => setSubmitted(false)} 
                                className="text-sm font-medium text-brand-green hover:text-black transition-colors"
                            >
                                Try another email
                            </button>
                        </div>
                    )}
                </div>
            </ScrollReveal>
        </div>

        {/* Right Image Side */}
        <div className="hidden lg:block relative w-0 flex-1 bg-gray-50">
            <img className="absolute inset-0 h-full w-full object-cover" src="https://picsum.photos/1000/1000?architecture" alt="Background" />
            <div className="absolute inset-0 bg-gray-900/40 mix-blend-multiply"></div>
            <div className="absolute bottom-10 left-10 text-white p-10">
                <blockquote className="text-2xl font-serif italic mb-4">
                    "Secure, fast, and reliable. Exactly what we needed."
                </blockquote>
                <p className="font-bold">David Chen</p>
                <p className="text-sm opacity-80">CTO at GrowthLabs</p>
            </div>
        </div>
    </div>
  );
};