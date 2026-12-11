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
import { scrollToSection, siteConfig } from '../data/siteConfig';
import '../styles/home.css';

export function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState('');

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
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
        <HomeHero />

        {/* 2. About Us */}
        <AboutSection />

        {/* 3. Services */}
        <ServicesSection onSelectService={setSelectedServiceForQuote} />

        {/* 4. Our Journey in Numbers */}
        <JourneyInNumbers tone="charcoal" />

        {/* 5. How We Work */}
        <HowWeWork tone="ivory" />

        {/* 6. Testimonials */}
        <Testimonial />

        {/* 7. Our Events & Gallery */}
        <GallerySection />

        {/* 8. Contact Us */}
        <ContactSection preselectedEventType={selectedServiceForQuote} />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
