'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Search, Ticket, Calendar, PlusCircle, User, LogOut, ChevronDown, Sparkles, LayoutDashboard, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../features/auth/hooks/useAuth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setIsProfileDropdownOpen(false);
      setIsMenuOpen(false);
      router.push('/');
    } catch (err) {
      console.error('Failed to log out:', err);
    }
  };

  const navLinks = [
    { label: 'Criar evento', href: '#organizadores', icon: PlusCircle },
    { label: 'Meus eventos', href: '#eventos', icon: Calendar },
    { label: 'Meus ingressos', href: '#ingressos', icon: Ticket },
  ];


  return (
    <header id="app-header" className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a id="logo-link" href="#" className="flex items-center gap-2 group">
              <div className="bg-emerald-600 text-white p-1.5 rounded-lg transition-transform duration-300 group-hover:scale-105">
                <Ticket className="w-5 h-5" />
              </div>
              <span className="font-sans font-extrabold text-xl tracking-tight text-slate-900">
                Ticket<span className="text-emerald-600">100</span>
              </span>
            </a>
          </div>

          {/* Central Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                id="header-search-input"
                type="text"
                placeholder="Buscar eventos, shows ou teatros..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-full bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all duration-200"
              />
            </div>
          </div>

          {/* Navigation Menu - Desktop */}
          <div className="hidden md:flex items-center gap-6 ml-auto">
            <nav className="flex items-center gap-6">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    id={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                    href={link.href}
                    className="flex items-center gap-2 text-[14px] font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    <Icon className="w-4.5 h-4.5 text-slate-500" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Profile Pill Menu Button - Desktop */}
            <div className="relative" ref={dropdownRef}>
              <button
                id="btn-profile-pill"
                type="button"
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center gap-2 px-3.5 py-1.5 border border-slate-200 rounded-full bg-white hover:shadow-md hover:border-slate-300 transition-all duration-200 shadow-sm cursor-pointer ml-1 select-none"
              >
                <Menu className="w-4 h-4 text-slate-500" />
                <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold overflow-hidden uppercase">
                  {isAuthenticated && user?.fullName ? (
                    user.fullName.slice(0, 2)
                  ) : (
                    <User className="w-4 h-4 text-white" />
                  )}
                </div>
                {isAuthenticated && (
                  <span className="hidden lg:inline text-xs font-extrabold text-slate-700 max-w-[80px] truncate">
                    {user?.fullName.split(' ')[0]}
                  </span>
                )}
              </button>

              {/* Profile Dropdown List */}
              <AnimatePresence>
                {isProfileDropdownOpen && (
                  <motion.div
                    id="profile-dropdown-menu"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2.5 w-64 bg-white border border-slate-100 rounded-2xl shadow-xl py-2 z-50 origin-top-right text-left"
                  >
                    {isAuthenticated ? (
                      <>
                        {/* User Profile Card info */}
                        <div className="px-4 py-3 border-b border-slate-50">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Logado como</p>
                          <p className="text-sm font-black text-slate-950 mt-0.5 truncate uppercase">{user?.fullName}</p>
                          <p className="text-xs font-semibold text-slate-500 truncate">{user?.email}</p>
                        </div>
                        
                        {/* User actions */}
                        <div className="py-1">
                          <Link
                            href="/dashboard"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                          >
                            <LayoutDashboard className="w-4 h-4 text-slate-400" />
                            <span>Meu Painel</span>
                          </Link>
                          <Link
                            href="/dashboard/ingressos"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                          >
                            <Ticket className="w-4 h-4 text-slate-400" />
                            <span>Meus ingressos</span>
                          </Link>
                          <Link
                            href="/dashboard/perfil"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                          >
                            <User className="w-4 h-4 text-slate-400" />
                            <span>Meu perfil</span>
                          </Link>
                          <Link
                            href="/dashboard/configuracoes"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                          >
                            <Settings className="w-4 h-4 text-slate-400" />
                            <span>Configurações</span>
                          </Link>
                        </div>

                        <div className="border-t border-slate-50 mt-1 pt-1.5 px-2">
                          <button
                            id="btn-profile-logout"
                            type="button"
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-bold text-rose-600 hover:bg-rose-50/50 rounded-xl transition-colors text-left cursor-pointer"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Sair da conta</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="px-4 py-2.5">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Bem-vindo ao Ticket100</p>
                        </div>
                        <div className="px-2 py-1 space-y-1">
                          <Link
                            href="/login"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-extrabold text-slate-800 hover:bg-slate-50 rounded-xl transition-colors"
                          >
                            <User className="w-4 h-4 text-slate-400" />
                            <span>Fazer Login</span>
                          </Link>
                          <Link
                            href="/cadastro"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-extrabold bg-slate-905 text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors text-center justify-center shadow-sm"
                          >
                            <span>Criar uma conta</span>
                          </Link>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              id="btn-mobile-menu-toggle"
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none transition-colors"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Slidedown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-slate-100 bg-white"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              
              {/* Search Bar - Mobile */}
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  id="header-search-mobile"
                  type="text"
                  placeholder="Buscar eventos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none text-sm"
                />
              </div>

              {/* Navigation Links - Mobile */}
              <div className="space-y-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      id={`nav-link-mobile-${link.label.toLowerCase().replace(' ', '-')}`}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:text-emerald-600 hover:bg-slate-50 transition-colors"
                    >
                      <Icon className="w-5 h-5 text-slate-400 group-hover:text-emerald-600" />
                      {link.label}
                    </a>
                  );
                })}
              </div>

              {/* Auth Buttons - Mobile */}
              <div className="pt-4 border-t border-slate-100">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 px-3 py-2 bg-slate-50 rounded-2xl">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center text-sm font-bold uppercase shrink-0">
                        {user?.fullName.slice(0, 2)}
                      </div>
                      <div className="min-w-0 flex-1 text-left">
                        <p className="text-sm font-black text-slate-950 truncate uppercase leading-tight">{user?.fullName}</p>
                        <p className="text-xs font-semibold text-slate-500 truncate mt-0.5 leading-none">{user?.email}</p>
                      </div>
                    </div>
                    <button
                      id="btn-logout-mobile"
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 font-extrabold text-sm transition-all shadow-sm border border-rose-100 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sair da Conta</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      id="btn-login-mobile"
                      href="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-center py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center cursor-pointer"
                    >
                      Entrar
                    </Link>
                    <Link
                      id="btn-register-mobile"
                      href="/cadastro"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-center py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm flex items-center justify-center cursor-pointer"
                    >
                      Cadastrar
                    </Link>
                  </div>
                )}
              </div>


            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
