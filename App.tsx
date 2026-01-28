import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { FeaturesPage } from './components/pages/FeaturesPage';
import { SolutionsPage } from './components/pages/SolutionsPage';
import { AnalyticsPage } from './components/pages/AnalyticsPage';
import { PricingPage } from './components/pages/PricingPage';
import { LoginPage } from './components/pages/LoginPage';
import { SignUpPage } from './components/pages/SignUpPage';
import { ForgotPasswordPage } from './components/pages/ForgotPasswordPage';
// New Pages
import { AboutPage } from './components/pages/AboutPage';
import { CareersPage } from './components/pages/CareersPage';
import { BlogPage } from './components/pages/BlogPage';
import { ContactPage } from './components/pages/ContactPage';
import { CommunityPage } from './components/pages/CommunityPage';
import { HelpCenterPage } from './components/pages/HelpCenterPage';
import { StatusPage } from './components/pages/StatusPage';
import { TermsPage } from './components/pages/TermsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'features': return <FeaturesPage />;
      case 'solutions': return <SolutionsPage />;
      case 'analytics': return <AnalyticsPage />;
      case 'pricing': return <PricingPage />;
      case 'login': return <LoginPage onNavigate={handleNavigation} />;
      case 'signup': return <SignUpPage onNavigate={handleNavigation} />;
      case 'forgot-password': return <ForgotPasswordPage onNavigate={handleNavigation} />;
      
      // New Pages
      case 'about': return <AboutPage />;
      case 'careers': return <CareersPage />;
      case 'blog': return <BlogPage />;
      case 'contact': return <ContactPage />;
      case 'community': return <CommunityPage />;
      case 'help': return <HelpCenterPage />;
      case 'status': return <StatusPage />;
      case 'terms': return <TermsPage />;
      
      default: return <HomePage onNavigate={handleNavigation} />;
    }
  };

  const isAuthPage = currentPage === 'login' || currentPage === 'signup' || currentPage === 'forgot-password';

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-[#F3F5F7]">
      {!isAuthPage && <Navbar onNavigate={handleNavigation} activePage={currentPage} />}
      <main className="flex-grow">
        {renderPage()}
      </main>
      {!isAuthPage && <Footer onNavigate={handleNavigation} />}
    </div>
  );
}

export default App;