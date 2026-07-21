'use client';

import React, { useState, useEffect } from 'react';
import { Search, MapPin, Calendar, ChevronDown, X, Compass, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

interface CarouselItem {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  bannerBg: string;
  textColor: string;
  highlightText: string;
  image: string;
  gradientFrom: string;
  gradientTo: string;
}

const carouselItems: CarouselItem[] = [
  {
    id: 'expert-xp',
    title: 'EXPERT XP 2026',
    subtitle: 'O maior festival de investimentos do mundo.',
    highlightText: 'CREDENCIAL VÁLIDA PARA 23, 24 E 25/07 - SÃO PAULO EXPO',
    location: 'São Paulo - SP',
    date: '23 de Jul a 25 de Jul',
    bannerBg: 'bg-gradient-to-br from-[#FFD700] via-[#F4C430] to-[#E5B80B]',
    textColor: 'text-slate-950',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop',
    gradientFrom: 'from-yellow-400',
    gradientTo: 'to-yellow-600',
  },
  {
    id: 'santo-xote',
    title: 'FESTIVAL SANTO XOTE 2026',
    subtitle: 'A melhor experiência de forró e música regional.',
    highlightText: 'ARENA HALL - BELO HORIZONTE, MG • INGRESSOS DE LOTE 1',
    location: 'Belo Horizonte - MG',
    date: '11 de Setembro',
    bannerBg: 'bg-gradient-to-br from-emerald-600 via-teal-700 to-indigo-900',
    textColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
    gradientFrom: 'from-emerald-600',
    gradientTo: 'to-indigo-950',
  },
  {
    id: 'zeppelin-concert',
    title: 'LED ZEPPELIN IN CONCERT',
    subtitle: 'Orquestra Sinfônica interpretando os maiores clássicos do rock.',
    highlightText: 'TEATRO BRADESCO - SÃO PAULO, SP • ÚLTIMOS INGRESSOS DISPONÍVEIS',
    location: 'São Paulo - SP',
    date: '20 de Setembro',
    bannerBg: 'bg-gradient-to-br from-slate-900 via-purple-950 to-slate-950',
    textColor: 'text-purple-100',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop',
    gradientFrom: 'from-purple-900',
    gradientTo: 'to-slate-950',
  },
  {
    id: 'saas-summit',
    title: 'SAAS SUMMIT BRASIL 2026',
    subtitle: 'O maior encontro de empreendedores e inovação tecnológica.',
    highlightText: 'CENTROSUL - FLORIANÓPOLIS, SC • EXPOSITORES E PALESTRANTES CONFIRMADOS',
    location: 'Florianópolis - SC',
    date: '14 de Out a 16 de Out',
    bannerBg: 'bg-gradient-to-br from-blue-600 via-indigo-700 to-violet-950',
    textColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop',
    gradientFrom: 'from-blue-600',
    gradientTo: 'to-violet-950',
  }
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationValue, setLocationValue] = useState('Qualquer lugar');
  const [showTooltip, setShowTooltip] = useState(true);

  // Auto scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselItems.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % carouselItems.length);
  };

  // Safe index calculations for modular stack
  const getSlidePosition = (index: number) => {
    const total = carouselItems.length;
    const diff = (index - activeIndex + total) % total;
    
    if (diff === 0) return 'center';
    if (diff === 1 || (diff === total - 1 && total === 2)) return 'right';
    if (diff === total - 1) return 'left';
    return 'hidden';
  };

  return (
    <section id="hero-section" className="relative pt-24 pb-12 sm:pb-16 bg-white overflow-hidden flex flex-col items-center">
      
      {/* Decorative subtle background gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-emerald-100/50 blur-3xl" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* Search & Filter Container (Flutuante e Arredondada) */}
        <div className="relative w-full max-w-2xl mb-12">
          
          {/* Tooltip Azul Flutuante (Reativo e Fechável) */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                id="location-tooltip"
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-[-72px] right-[40px] md:right-[60px] z-50 bg-[#1A73E8] text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 text-[13px] font-semibold tracking-tight"
              >
                {/* Arrow pointer */}
                <div className="absolute bottom-[-6px] right-[32px] w-3 h-3 bg-[#1A73E8] rotate-45" />
                
                <div className="bg-white/20 p-1 rounded-lg">
                  <Compass className="w-4 h-4 text-white" />
                </div>
                <span>Descubra o que fazer perto de você</span>
                <button
                  id="close-tooltip-btn"
                  type="button"
                  onClick={() => setShowTooltip(false)}
                  className="text-white/80 hover:text-white ml-2 transition-colors focus:outline-none"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Search Bar Structure */}
          <div className="bg-white rounded-full border border-slate-200/80 shadow-lg shadow-slate-100/60 p-1.5 flex items-center justify-between gap-2">
            
            {/* Input field */}
            <div className="flex-1 flex items-center gap-3 pl-4">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                id="main-experience-search"
                type="text"
                placeholder="Buscar experiências..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none p-0 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 text-[14px] font-semibold"
              />
            </div>

            {/* Divider */}
            <div className="w-px h-6 bg-slate-200" />

            {/* Location selector dropdown mock */}
            <div className="relative">
              <button
                id="location-selector-dropdown-btn"
                type="button"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-slate-700 hover:bg-slate-50 text-[14px] font-bold transition-all whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-slate-500" />
                <span>{locationValue}</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
            </div>

          </div>
        </div>

        {/* 3D Stack Carousel Coverflow Viewport */}
        <div className="relative w-full max-w-4xl aspect-[16/9] sm:aspect-[21/9] flex items-center justify-center overflow-visible mt-2">
          
          {/* Navigation Arrow Left */}
          <button
            id="carousel-nav-prev"
            type="button"
            onClick={handlePrev}
            className="absolute left-2 md:left-[-24px] z-40 w-10 h-10 rounded-full bg-white border border-slate-150 shadow-md hover:shadow-lg flex items-center justify-center text-slate-700 hover:text-slate-900 transition-all focus:outline-none shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Navigation Arrow Right */}
          <button
            id="carousel-nav-next"
            type="button"
            onClick={handleNext}
            className="absolute right-2 md:right-[-24px] z-40 w-10 h-10 rounded-full bg-white border border-slate-150 shadow-md hover:shadow-lg flex items-center justify-center text-slate-700 hover:text-slate-900 transition-all focus:outline-none shrink-0 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Carousel Stack Container */}
          <div className="relative w-full h-full max-w-3xl flex items-center justify-center">
            {carouselItems.map((item, index) => {
              const position = getSlidePosition(index);
              
              if (position === 'hidden') return null;

              // Design custom parameters for 3D effect
              let styleClasses = '';
              let animateStyles = {};

              if (position === 'center') {
                styleClasses = 'z-35 scale-100 opacity-100 pointer-events-auto shadow-2xl';
                animateStyles = { x: 0, rotateY: 0, zIndex: 30 };
              } else if (position === 'left') {
                styleClasses = 'z-20 scale-[0.82] md:scale-[0.86] opacity-40 blur-[1px] md:blur-[2px] pointer-events-none shadow-md';
                animateStyles = { x: '-28%', rotateY: 10, zIndex: 10 };
              } else if (position === 'right') {
                styleClasses = 'z-20 scale-[0.82] md:scale-[0.86] opacity-40 blur-[1px] md:blur-[2px] pointer-events-none shadow-md';
                animateStyles = { x: '28%', rotateY: -10, zIndex: 10 };
              }

              return (
                <motion.div
                  key={item.id}
                  id={`carousel-slide-${item.id}`}
                  animate={animateStyles}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute w-full h-full rounded-2xl md:rounded-[24px] overflow-hidden ${item.bannerBg} ${styleClasses} flex flex-col justify-between p-6 sm:p-10 cursor-pointer`}
                  onClick={() => {
                    if (position !== 'center') {
                      setActiveIndex(index);
                    }
                  }}
                >
                  
                  {/* Decorative faint circles on banner */}
                  <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                  <div className="absolute right-[-10%] top-[-10%] w-[320px] h-[320px] rounded-full bg-white/10 blur-2xl pointer-events-none" />

                  {/* Banner Header Section */}
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="bg-slate-950/10 backdrop-blur-md rounded-xl px-3 py-1 border border-white/10">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-900/80">
                        DESTAQUE
                      </span>
                    </div>
                  </div>

                  {/* Banner Center Title Graphic */}
                  <div className="relative z-10 my-auto text-left max-w-lg">
                    <h2 className={`font-sans font-black text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-none uppercase ${item.textColor}`}>
                      {item.title}
                    </h2>
                    <p className={`mt-2 text-sm sm:text-base font-bold leading-tight opacity-90 max-w-md ${item.textColor}`}>
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Banner Bottom Tag */}
                  <div className="relative z-10 mt-auto pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-[10px] sm:text-xs font-bold tracking-tight uppercase opacity-75 text-slate-900 max-w-sm">
                      {item.highlightText}
                    </span>
                    <Link
                      id={`btn-carousel-cta-${item.id}`}
                      href="/checkout"
                      className="bg-slate-950 text-white rounded-full px-5 py-2 text-xs font-bold shadow hover:bg-slate-800 transition-all self-start sm:self-auto shrink-0 whitespace-nowrap flex items-center justify-center cursor-pointer"
                    >
                      Garantir Vaga
                    </Link>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Carousel Pagination Dots */}
        <div id="carousel-dots-container" className="flex items-center gap-2.5 mt-8 mb-6">
          {carouselItems.map((_, index) => (
            <button
              key={index}
              id={`carousel-dot-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index ? 'w-8 bg-[#1A73E8]' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
              }`}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Dynamically Updated Event Details Panel (Below Dots) */}
        <div className="text-center max-w-2xl mt-4 px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-3"
            >
              <h3 className="font-sans font-black text-2xl sm:text-3.5xl text-slate-900 tracking-tight leading-none uppercase">
                {carouselItems[activeIndex].title}
              </h3>
              
              {/* Event Location and Calendar Badges */}
              <div className="flex flex-wrap items-center justify-center gap-5 text-slate-500 text-[13px] sm:text-sm font-semibold mt-1">
                
                {/* Location tag */}
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{carouselItems[activeIndex].location}</span>
                </div>

                {/* Vertical dot separator */}
                <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300" />

                {/* Calendar tag */}
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{carouselItems[activeIndex].date}</span>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
