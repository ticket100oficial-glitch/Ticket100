'use client';

import React, { useState } from 'react';
import { Menu, X, Search, Ticket, Calendar, Grid, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export interface HeaderLink {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface HeaderProps {
  brandName?: string;
  links?: HeaderLink[];
  onSearch?: (query: string) => void;
  onLoginClick?: () => void;
  onRegisterClick?: () => void;
  className?: string;
}

const defaultLinks: HeaderLink[] = [
  { label: 'Eventos', href: '#eventos', icon: Calendar },
  { label: 'Categorias', href: '#categorias', icon: Grid },
  { label: 'Criar Evento', href: '#organizadores', icon: Sparkles },
];

export default function Header({
  brandName = 'Ticket100',
  links = defaultLinks,
  onSearch,
  onLoginClick,
  onRegisterClick,
  className,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  return (
    <header
      id="layout-header"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand/Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center gap-2 group">
              <div className="bg-emerald-600 text-white p-1.5 rounded-lg transition-transform duration-300 group-hover:scale-105">
                <Ticket className="w-5 h-5" />
              </div>
              <span className="font-sans font-extrabold text-xl tracking-tight text-slate-900">
                {brandName.substring(0, brandName.length - 3)}
                <span className="text-emerald-600">
                  {brandName.substring(brandName.length - 3)}
                </span>
              </span>
            </a>
          </div>

          {/* Central Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                placeholder="Buscar eventos, shows ou teatros..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-full bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all duration-200"
              />
            </div>
          </form>

          {/* Nav menu links */}
          <nav className="hidden lg:flex items-center gap-6">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
                >
                  <Icon className="w-4 h-4 opacity-70" />
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onLoginClick}
              type="button"
              className="text-sm font-semibold text-slate-700 hover:text-emerald-600 px-4 py-2 rounded-full transition-colors cursor-pointer"
            >
              Entrar
            </button>
            <button
              onClick={onRegisterClick}
              type="button"
              className="text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow cursor-pointer"
            >
              Cadastrar
            </button>
          </div>

          {/* Hamburger button on mobile */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none transition-colors cursor-pointer"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Slidedown navigation menu on mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-slate-100 bg-white"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              
              {/* Search on mobile */}
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Search className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  placeholder="Buscar eventos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none text-sm"
                />
              </form>

              {/* Links on mobile */}
              <div className="space-y-1">
                {links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:text-emerald-600 hover:bg-slate-50 transition-colors"
                    >
                      <Icon className="w-5 h-5 text-slate-400" />
                      {link.label}
                    </a>
                  );
                })}
              </div>

              {/* Actions on mobile */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    if (onLoginClick) onLoginClick();
                  }}
                  type="button"
                  className="w-full text-center py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Entrar
                </button>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    if (onRegisterClick) onRegisterClick();
                  }}
                  type="button"
                  className="w-full text-center py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm cursor-pointer"
                >
                  Cadastrar
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
