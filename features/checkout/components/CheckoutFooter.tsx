'use client';

import React from 'react';
import { ShieldAlert, HelpCircle } from 'lucide-react';

export default function CheckoutFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="border-t border-slate-100 bg-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-xs">
          
          <div className="flex items-center gap-1.5 font-medium">
            <ShieldAlert className="w-4 h-4 text-slate-400" />
            <span>Processado de forma criptografada por Ticket100 Payments</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#ajuda" className="flex items-center gap-1 hover:text-slate-600 transition-colors font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              Precisa de ajuda com a compra?
            </a>
            <span>© {currentYear} Ticket100</span>
          </div>

        </div>
      </div>
    </div>
  );
}
