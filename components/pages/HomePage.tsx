import React from 'react';
import { Hero } from '../Hero';
import { TrustedBy } from '../TrustedBy';
import { Features } from '../Features';
import { CTA } from '../CTA';
import { ScrollReveal } from '../ScrollReveal';

export const HomePage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="animate-fade-in">
        <Hero />
        <ScrollReveal animation="fade-up" delay={100}>
             <TrustedBy />
        </ScrollReveal>
        <Features />
        <CTA />
    </div>
  );
};