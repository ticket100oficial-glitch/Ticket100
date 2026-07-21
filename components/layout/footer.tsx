'use client';

import React from 'react';
import { Ticket, Github, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLinkItem[];
}

export interface FooterProps {
  brandName?: string;
  brandDescription?: string;
  groups?: FooterLinkGroup[];
  className?: string;
}

const defaultGroups: FooterLinkGroup[] = [
  {
    title: 'Ticket100',
    links: [
      { label: 'Sobre nós', href: '#sobre' },
      { label: 'Trabalhe conosco', href: '#carreiras' },
      { label: 'Blog', href: '#blog' },
    ],
  },
  {
    title: 'Suporte',
    links: [
      { label: 'Central de Ajuda', href: '#ajuda' },
      { label: 'Contato', href: '#contato' },
      { label: 'Segurança', href: '#seguranca' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Termos de Uso', href: '#termos' },
      { label: 'Políticas de Privacidade', href: '#privacidade' },
      { label: 'Regras de Reembolso', href: '#reembolso' },
    ],
  },
];

export default function Footer({
  brandName = 'Ticket100',
  brandDescription = 'Plataforma ágil e inteligente para venda de ingressos e gestão de eventos. Criando experiências inesquecíveis para organizadores e participantes.',
  groups = defaultGroups,
  className,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="layout-footer"
      className={cn("bg-slate-900 text-slate-400 border-t border-slate-800", className)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand/Logo Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 text-slate-950 p-1.5 rounded-lg">
                <Ticket className="w-5 h-5" />
              </div>
              <span className="font-sans font-extrabold text-xl tracking-tight text-white">
                {brandName.substring(0, brandName.length - 3)}
                <span className="text-emerald-500">
                  {brandName.substring(brandName.length - 3)}
                </span>
              </span>
            </div>
            
            <p className="text-sm font-normal text-slate-400 max-w-sm leading-relaxed">
              {brandDescription}
            </p>

            {/* Social media connections */}
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-emerald-400 hover:bg-slate-700 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-emerald-400 hover:bg-slate-700 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-emerald-400 hover:bg-slate-700 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-emerald-400 hover:bg-slate-700 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Dynamic Link groups */}
          <div className="md:col-span-7 grid grid-cols-3 gap-6 sm:gap-8">
            {groups.map((group) => (
              <div key={group.title} className="space-y-4">
                <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-white">
                  {group.title}
                </h4>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} {brandName}. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1.5 font-medium">
            <span>Desenvolvido pela AI SaaS Factory com</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
}
