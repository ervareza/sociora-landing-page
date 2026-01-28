import React from 'react';
import { ScrollReveal } from '../ScrollReveal';

export const TermsPage = () => {
  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Terms of Service & Privacy Policy</h1>
            
            <div className="prose prose-gray max-w-none text-gray-500">
                <p className="text-lg mb-8">
                    Last updated: March 15, 2024. Please read these terms carefully before using Sociora.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h3>
                <p className="mb-6">
                    By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this websites particular services, you shall be subject to any posted guidelines or rules applicable to such services.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4">2. Privacy Policy</h3>
                <p className="mb-6">
                    We value your privacy. We do not sell your personal data to third parties. We collect only the data necessary to provide our services, including but not limited to email addresses for account creation and social media tokens for API connectivity.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4">3. User Conduct</h3>
                <p className="mb-6">
                    You agree not to use the service to post content that is hate speech, threatening, or pornographic; incites violence; or contains nudity or graphic or gratuitous violence.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-4">4. Limitation of Liability</h3>
                <p className="mb-6">
                    In no event shall Sociora, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                </p>
            </div>
        </ScrollReveal>
      </div>
    </div>
  );
};