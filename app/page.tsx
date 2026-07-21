import React from 'react';
import Header from '../components/home/header';
import Hero from '../components/home/hero';
import Categories from '../components/home/categories';
import AdBanner from '../components/home/ad-banner';
import EventSection from '../components/home/event-section';
import OrganizerBanner from '../components/home/organizer-banner';
import Footer from '../components/home/footer';
import { destaqueEvents, proximosEvents } from '../components/home/mock-data';

export default function HomePage() {
  // Dynamic filter to gather all theater, stand-up, and family/kids events for the second section
  const theaterAndComedyEvents = [
    ...destaqueEvents.filter(e => e.category === 'Teatro' || e.category === 'Infantil'),
    ...proximosEvents.filter(e => e.category === 'Teatro' || e.category === 'Infantil')
  ].slice(0, 4); // Capture exactly 4 for a perfect desktop row grid

  // Gather other popular/destaque events for the first section
  const popular24hEvents = destaqueEvents.slice(0, 4);

  return (
    <main className="min-h-screen bg-white font-sans selection:bg-blue-500/20 selection:text-blue-900">
      {/* 1. Navigation Header */}
      <Header />

      {/* 2. Hero Section & 3D Coverflow Carousel */}
      <Hero />

      {/* 3. Browse by Categories / Collections */}
      <Categories />

      {/* 4. Promotional Ad Banner (Led Zeppelin) */}
      <AdBanner />

      {/* 5. Eventos mais comprados nas últimas 24h */}
      <EventSection
        id="eventos-comprados-24h"
        title="Eventos mais comprados nas últimas 24h"
        description="Fique por dentro das experiências que estão esgotando rapidamente e garanta seu lugar com total agilidade."
        events={popular24hEvents}
        variant="minimal"
      />

      {/* 6. Peças de teatro e stand up comedy */}
      <EventSection
        id="pecas-teatro-comedy"
        title="Peças de teatro e stand up comedy"
        description="Espetáculos dramáticos, comédia stand-up e atrações imperdíveis para toda a família dar boas risadas juntas."
        events={theaterAndComedyEvents}
        variant="minimal"
      />

      {/* 7. Área de Organizadores (CTA Banner) */}
      <OrganizerBanner />

      {/* 8. Footer */}
      <Footer />
    </main>
  );
}
