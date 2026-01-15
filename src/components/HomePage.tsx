import React from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import ProductListing from './ProductListing';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import EarnWithUsSection from './EarnWithUsSection';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <div id="products">
        <ProductListing />
      </div>
      <div id="about">
        <AboutSection />
      </div>
      <div id="earn">
        <EarnWithUsSection />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
};

export default HomePage;