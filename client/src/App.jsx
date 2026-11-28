import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesMenu from './components/ServicesMenu';
import ServicesPage from './components/ServicesPage';
import PackagesShowcase from './components/PackagesShowcase';
import SpaGallery from './components/SpaGallery';
import WhySukham from './components/WhySukham';
import BookingSection from './components/BookingSection';
import GoogleReviews from './components/GoogleReviews';
import LocationMap from './components/LocationMap';
import FaqSection from './components/FaqSection';
import MobileStickyBar from './components/MobileStickyBar';
import Footer from './components/Footer';

function getPageFromLocation() {
  return window.location.pathname === '/services' ? 'services' : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromLocation);
  const [bookingPrefill, setBookingPrefill] = useState(null);

  useEffect(() => {
    const onPopState = () => setCurrentPage(getPageFromLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const scrollTo = (selector) => {
    requestAnimationFrame(() => {
      const el = document.querySelector(selector);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const navigateToHome = (sectionSelector = '#top') => {
    if (currentPage !== 'home') {
      window.history.pushState({}, '', '/');
      setCurrentPage('home');
      setTimeout(() => scrollTo(sectionSelector), 60);
    } else {
      scrollTo(sectionSelector);
    }
  };

  const navigateToServices = () => {
    if (currentPage !== 'services') {
      window.history.pushState({}, '', '/services');
      setCurrentPage('services');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookService = (selection) => {
    setBookingPrefill({ ...selection, _ts: Date.now() });
    navigateToHome('#book');
  };

  return (
    <div className="min-h-screen bg-sand-50 text-charcoal-900">
      <Navbar
        currentPage={currentPage}
        onNavigateHome={navigateToHome}
        onNavigateServices={navigateToServices}
        onBookClick={() => navigateToHome('#book')}
      />

      {currentPage === 'services' ? (
        <ServicesPage
          onBackHome={() => navigateToHome('#top')}
          onBookService={handleBookService}
        />
      ) : (
        <main>
          <Hero
            onBookClick={() => navigateToHome('#book')}
            onViewServices={navigateToServices}
          />
          <ServicesMenu
            onBookService={handleBookService}
            onViewAllServices={navigateToServices}
          />
          <PackagesShowcase onBookService={handleBookService} />
          <SpaGallery />
          <WhySukham />
          <BookingSection prefill={bookingPrefill} />
          <GoogleReviews />
          <LocationMap />
          <FaqSection />
        </main>
      )}

      <Footer
        onNavigateHome={navigateToHome}
        onNavigateServices={navigateToServices}
      />
      <MobileStickyBar onBookClick={() => navigateToHome('#book')} />
    </div>
  );
}
