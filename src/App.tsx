import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProperties from './components/FeaturedProperties';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import PropertyDetails from './components/PropertyDetails';
import Testimonials from './components/Testimonials';
import WhatsAppFAB from './components/WhatsAppFAB';
import { Property } from './types';

export default function App() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  return (
    <div className="font-sans antialiased text-gray-900 bg-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {selectedProperty ? (
          <PropertyDetails 
            property={selectedProperty} 
            onBack={() => setSelectedProperty(null)} 
          />
        ) : (
          <>
            <Hero />
            <FeaturedProperties onSelectProperty={setSelectedProperty} />
            <AboutUs />
            <Services />
            <Testimonials />
            <ContactUs />
          </>
        )}
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
