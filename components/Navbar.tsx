import React, { useState } from 'react';
import { Menu, X, ChevronDown, Command } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

export const Navbar = ({ onNavigate, activePage }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNav = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinkClass = (page: string) => 
    `cursor-pointer font-medium text-sm transition-colors ${
      activePage === page ? 'text-brand-green font-semibold' : 'text-gray-600 hover:text-gray-900'
    }`;

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#F3F5F7]/90 backdrop-blur-md border-b border-gray-200/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div onClick={() => handleNav('home')} className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <Command className="h-6 w-6 text-brand-green transition-transform group-hover:rotate-12" />
            <span className="font-bold text-xl tracking-tight text-brand-dark">Sociora</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => handleNav('home')} className={navLinkClass('home')}>Home</button>
            <button onClick={() => handleNav('features')} className={navLinkClass('features')}>Features</button>
            <button onClick={() => handleNav('solutions')} className={navLinkClass('solutions')}>Solutions</button>
            <button onClick={() => handleNav('analytics')} className={navLinkClass('analytics')}>Analytics</button>
            <button onClick={() => handleNav('pricing')} className={navLinkClass('pricing')}>Pricing</button>
          </div>

          {/* Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button onClick={() => handleNav('login')} className="text-gray-700 hover:text-gray-900 font-medium text-sm px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors">
              Login
            </button>
            <button onClick={() => handleNav('signup')} className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-all shadow-sm hover:shadow-lg transform hover:-translate-y-0.5">
              Sign Up
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl animate-fade-in-down">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <button onClick={() => handleNav('home')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Home</button>
            <button onClick={() => handleNav('features')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Features</button>
            <button onClick={() => handleNav('solutions')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Solutions</button>
            <button onClick={() => handleNav('analytics')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Analytics</button>
            <button onClick={() => handleNav('pricing')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Pricing</button>
            <div className="pt-4 flex flex-col space-y-3 px-3">
               <button onClick={() => handleNav('login')} className="text-center w-full py-2 text-gray-700 font-medium border border-gray-200 rounded-lg">Login</button>
               <button onClick={() => handleNav('signup')} className="w-full bg-black text-white px-5 py-3 rounded-lg text-sm font-medium">Sign Up</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};