import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { Mail, MapPin, Phone } from 'lucide-react';

export const ContactPage = () => {
  return (
    <div className="min-h-screen bg-[#F3F5F7] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-8">
                <ScrollReveal>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get in touch</h1>
                    <p className="text-lg text-gray-500 mb-12">
                        Have a question or just want to say hi? We'd love to hear from you.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                                <Mail className="w-5 h-5 text-gray-700" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">Email</h4>
                                <p className="text-gray-500">support@sociora.com</p>
                                <p className="text-gray-500">sales@sociora.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                                <MapPin className="w-5 h-5 text-gray-700" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">Office</h4>
                                <p className="text-gray-500">123 Innovation Dr, Suite 400</p>
                                <p className="text-gray-500">San Francisco, CA 94103</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                                <Phone className="w-5 h-5 text-gray-700" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">Phone</h4>
                                <p className="text-gray-500">+1 (555) 123-4567</p>
                                <p className="text-xs text-gray-400">Mon-Fri from 8am to 5pm</p>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>

            {/* Form */}
            <ScrollReveal delay={200}>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <form className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-green focus:ring-0 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-green focus:ring-0 outline-none" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-green focus:ring-0 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                            <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-green focus:ring-0 outline-none"></textarea>
                        </div>
                        <button className="w-full bg-[#1a2e1a] text-white py-4 rounded-xl font-bold hover:bg-black transition-colors">
                            Send Message
                        </button>
                    </form>
                </div>
            </ScrollReveal>

        </div>
      </div>
    </div>
  );
};