import { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import SEO from './components/SEO';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact, { ContactFormData } from './pages/Contact';
import { supabase } from './lib/supabase';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const handleContactSubmit = async (data: ContactFormData) => {
    const { error } = await supabase.from('contact_submissions').insert([
      {
        name: data.name,
        email: data.email,
        phone: data.phone,
        service: data.service,
        message: data.message,
        status: 'new',
      },
    ]);

    if (error) {
      throw error;
    }
  };

  const seoProps = {
    home: {
      title: 'Elite Fitness - Premium Personal Training in Los Angeles',
      description:
        'Transform your body with elite one-on-one personal training. Expert coaching, customized programs, and proven results. Book your consultation today.',
    },
    about: {
      title: 'About - Elite Fitness Personal Training',
      description:
        'Meet your certified fitness coach with over 10 years of experience. Learn about our training philosophy and credentials.',
    },
    services: {
      title: 'Training Services & Pricing - Elite Fitness',
      description:
        'Explore our premium personal training packages. From single sessions to comprehensive transformation programs. Find the perfect fit for your goals.',
    },
    contact: {
      title: 'Contact - Book Your Free Consultation | Elite Fitness',
      description:
        'Ready to start your fitness journey? Contact Elite Fitness to schedule your complimentary consultation and discuss your goals.',
    },
  };

  const getCurrentSEO = () => {
    return seoProps[currentPage as keyof typeof seoProps] || seoProps.home;
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <About />;
      case 'services':
        return <Services onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact onSubmit={handleContactSubmit} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO {...getCurrentSEO()} />
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
