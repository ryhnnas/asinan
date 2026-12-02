import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import PortfolioCatalog from './components/PortfolioCatalog';
import FlavorExplorer from './components/FlavorExplorer';
import GallerySection from './components/GallerySection';
import EventAndTestimonials from './components/EventAndTestimonials';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';

export default function App() {
  const [lightboxState, setLightboxState] = useState({
    items: [],
    index: null,
  });

  const openSingleLightbox = (item) => {
    setLightboxState({ items: [item], index: 0 });
  };

  const openGalleryLightbox = (items, index) => {
    setLightboxState({ items, index });
  };

  const closeLightbox = () => {
    setLightboxState({ items: [], index: null });
  };

  const navigateLightbox = (nextIndex) => {
    setLightboxState((prev) => ({ ...prev, index: nextIndex }));
  };

  return (
    <div className="min-h-screen bg-[#FFFBF2] text-[#2A1508] overflow-x-clip">
      <Navbar />

      <main>
        <Hero onOpenLightbox={openSingleLightbox} />
        <AboutSection onOpenLightbox={openSingleLightbox} />
        <PortfolioCatalog onOpenLightbox={openSingleLightbox} />
        <FlavorExplorer />
        <GallerySection onOpenGalleryLightbox={openGalleryLightbox} />
        <EventAndTestimonials onOpenGalleryLightbox={openGalleryLightbox} />
      </main>

      <Footer />

      <LightboxModal
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </div>
  );
}
