'use client';

import React from 'react';
import { ShieldCheck, Smartphone, CalendarX, Lock } from 'lucide-react';

export default function SecurityInfo() {
  return (
    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 text-slate-800 font-bold text-xs uppercase tracking-wider">
        <Lock className="w-4 h-4 text-emerald-600" />
        <span>Garantia Ticket100</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        {/* Item 1 */}
        <div className="flex items-start gap-3">
          <div className="bg-emerald-50 text-emerald-600 p-1.5 rounded-lg shrink-0 border border-emerald-100">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <h5 className="font-sans font-bold text-xs text-slate-900 leading-snug">Compra 100% Segura</h5>
            <p className="text-[10px] text-slate-400 font-medium leading-normal">Seus dados pessoais e de pagamento são protegidos por criptografia de ponta.</p>
          </div>
        </div>

        {/* Item 2 */}
        <div className="flex items-start gap-3">
          <div className="bg-emerald-50 text-emerald-600 p-1.5 rounded-lg shrink-0 border border-emerald-100">
            <Smartphone className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <h5 className="font-sans font-bold text-xs text-slate-900 leading-snug">Ingresso 100% Digital</h5>
            <p className="text-[10px] text-slate-400 font-medium leading-normal">Não precisa imprimir. Acesse seu ingresso pelo smartphone através do app ou e-mail.</p>
          </div>
        </div>

        {/* Item 3 */}
        <div className="flex items-start gap-3">
          <div className="bg-emerald-50 text-emerald-600 p-1.5 rounded-lg shrink-0 border border-emerald-100">
            <CalendarX className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <h5 className="font-sans font-bold text-xs text-slate-900 leading-snug">Cancelamento Fácil</h5>
            <p className="text-[10px] text-slate-400 font-medium leading-normal">Reembolso integral garantido em até 7 dias após a compra, conforme regras do evento.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
