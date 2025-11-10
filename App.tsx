import React, { useState, useEffect } from 'react';
import type { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import IndustriesPage from './pages/IndustriesPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Home');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    // Scroll to top on initial load
    window.scrollTo(0, 0);
  }, []);

  const handleNavigate = (page: Page) => {
    // Don't reload if it's the same page, just scroll to top smoothly.
    if (page === currentPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsLoading(true);
    // Simulate a network delay for a better perceived performance on page transitions
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo(0, 0);
      setIsLoading(false);
    }, 300);
  };
  
  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'Products':
        return <ProductsPage />;
      case 'Services':
        return <ServicesPage />;
      case 'Industries':
        return <IndustriesPage />;
      case 'About':
        return <AboutPage />;
      case 'Careers':
        return <CareersPage />;
      case 'Contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-grow">
        {isLoading ? <LoadingSpinner /> : renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
