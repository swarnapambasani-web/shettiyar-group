import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { ScrollFlowLines } from '../components/ScrollFlowLines';
import { HomeHero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { JourneyInNumbers } from '../components/JourneyInNumbers';
import { HowWeWork } from '../components/HowWeWork';
import { Testimonial } from '../components/Testimonial';
import { GallerySection } from '../components/GallerySection';
import { ContactSection } from '../components/ContactSection';
import { scrollToSection } from '../data/siteConfig';
import { showTestimonialsSection } from '../data/testimonials';
import '../styles/home.css';

const OBSERVED_SECTION_IDS = [
  'home',
  'about',
  'our-journey',
  'services',
  'how-we-work',
  'gallery',
  'testimonials',
  'contact',
];

export function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedClassification, setSelectedClassification] = useState('all');
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState('All');
  const [quotePrefill, setQuotePrefill] = useState({
    eventType: '',
    note: '',
    version: 0,
  });

  const handleSelectServiceForQuote = (eventType, subFormatOrNote = '') => {
    const note = subFormatOrNote
      ? subFormatOrNote.startsWith('Requesting') || subFormatOrNote.startsWith('Inspired')
        ? subFormatOrNote
        : `Interested in: ${subFormatOrNote}`
      : '';
    setQuotePrefill((prev) => ({
      eventType: eventType || '',
      note,
      version: prev.version + 1,
    }));
  };

  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          const id = visible[0].target.id;
          setActiveSection(id === 'how-we-work' ? 'services' : id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    if (window.location.hash) {
      const targetId = window.location.hash.replace('#', '');
      setTimeout(() => {
        scrollToSection(targetId);
      }, 80);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ minHeight: '100svh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <ScrollFlowLines />
      <Navbar activeSection={activeSection} />

      <main style={{ flex: 1 }}>
        {/* 1. Home */}
        <HomeHero onSelectClassification={setSelectedClassification} />

        {/* 2. About Us */}
        <AboutSection onSelectClassification={setSelectedClassification} />

        {/* 3. Our Journey in Numbers */}
        <JourneyInNumbers tone="black" />

        {/* 4. Services */}
        <ServicesSection
          tone="charcoal"
          activeClassification={selectedClassification}
          onClassificationChange={setSelectedClassification}
          onSelectService={handleSelectServiceForQuote}
          onViewGalleryCategory={setSelectedGalleryCategory}
        />

        {/* 5. How We Work */}
        <HowWeWork tone="ivory" />

        {/* 6. Gallery */}
        <GallerySection
          tone={showTestimonialsSection ? 'black' : 'charcoal'}
          selectedCategory={selectedGalleryCategory}
          onCategoryChange={setSelectedGalleryCategory}
          onEnquireCategory={handleSelectServiceForQuote}
        />

        {/* 7. Testimonials (renders automatically once verified reviews are added) */}
        {showTestimonialsSection && <Testimonial tone="charcoal" />}

        {/* 8. Contact Us */}
        <ContactSection
          preselectedEventType={quotePrefill.eventType}
          preselectedNote={quotePrefill.note}
          prefillVersion={quotePrefill.version}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
