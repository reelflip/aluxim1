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
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import { BLOG_POSTS } from './constants';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Home');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    // Scroll to top on initial load
    window.scrollTo(0, 0);
  }, []);

  const handleNavigate = (page: Page) => {
    // Don't reload if it's the same page, just scroll to top smoothly.
    if (page === currentPage && !selectedPostId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setCurrentPage(page);
      setSelectedPostId(null); // Reset post selection when changing main page
      window.scrollTo(0, 0);
      setIsLoading(false);
    }, 300);
  };

  const handleSelectPost = (postId: string) => {
    setIsLoading(true);
    setTimeout(() => {
        setSelectedPostId(postId);
        window.scrollTo(0, 0);
        setIsLoading(false);
    }, 300);
  };

  const handleBackToBlog = () => {
     setIsLoading(true);
    setTimeout(() => {
        setSelectedPostId(null);
        window.scrollTo(0, 0);
        setIsLoading(false);
    }, 300);
  };
  
  const renderPage = () => {
    if (currentPage === 'Blog') {
      if (selectedPostId) {
        const post = BLOG_POSTS.find(p => p.id === selectedPostId);
        return post ? <BlogPostPage post={post} onBack={handleBackToBlog} /> : <BlogPage onSelectPost={handleSelectPost} />;
      }
      return <BlogPage onSelectPost={handleSelectPost} />;
    }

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