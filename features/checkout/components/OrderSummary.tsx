'use client';

import React, { useState } from 'react';
import { ShoppingBag, Tag, Ticket, Percent } from 'lucide-react';

interface OrderSummaryProps {
  ticketName: string;
  ticketPrice: number;
  quantity: number;
  serviceTaxRate?: number; // percentage, e.g. 0.10 for 10%
  discountPercent?: number; // dynamic state discount percentage
  onApplyPromoCode?: (code: string) => boolean;
}

export default function OrderSummary({
  ticketName,
  ticketPrice,
  quantity,
  serviceTaxRate = 0.10,
  discountPercent = 0,
  onApplyPromoCode,
}: OrderSummaryProps) {
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoApplied, setPromoApplied] = useState('');

  const subtotal = ticketPrice * quantity;
  const serviceTax = subtotal * serviceTaxRate;
  const discountAmount = (subtotal + serviceTax) * (discountPercent / 100);
  const total = subtotal + serviceTax - discountAmount;

  const formatPrice = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    if (!promoCode.trim()) {
      setPromoError('Insira um cupom válido');
      return;
    }

    if (onApplyPromoCode) {
      const success = onApplyPromoCode(promoCode.trim().toUpperCase());
      if (success) {
        setPromoApplied(promoCode.trim().toUpperCase());
        setPromoCode('');
      } else {
        setPromoError('Cupom inválido ou expirado');
      }
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl shadow-slate-950/10 border border-slate-800 space-y-6 sticky top-24">
      {/* Header */}
      <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
        <ShoppingBag className="w-5 h-5 text-emerald-400" />
        <h3 className="font-sans font-bold text-base text-white">Resumo do Pedido</h3>
      </div>

      {/* Item Details */}
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ingresso</p>
            <p className="text-sm font-bold text-white line-clamp-2">{ticketName}</p>
            <p className="text-xs text-slate-400 font-medium">
              {quantity}x {formatPrice(ticketPrice)}
            </p>
          </div>
          <span className="font-sans font-extrabold text-sm text-white shrink-0">
            {formatPrice(subtotal)}
          </span>
        </div>

        {/* Taxes and fees */}
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
          <span>Taxa de serviço (10%)</span>
          <span className="font-sans text-white">{formatPrice(serviceTax)}</span>
        </div>

        {/* Dynamic Discount */}
        {discountPercent > 0 && (
          <div className="flex items-center justify-between text-xs font-bold text-emerald-400 animate-fade-in">
            <span className="flex items-center gap-1">
              <Percent className="w-3.5 h-3.5" />
              Desconto ({discountPercent}%)
            </span>
            <span className="font-sans">-{formatPrice(discountAmount)}</span>
          </div>
        )}
      </div>

      {/* Promo Code Input */}
      <div className="pt-4 border-t border-slate-800">
        {promoApplied ? (
          <div className="bg-emerald-950/50 border border-emerald-800/60 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="text-[10px] text-emerald-400 font-extrabold uppercase tracking-widest font-mono">Cupom Ativo</p>
                <p className="text-xs font-bold text-white">{promoApplied}</p>
              </div>
            </div>
            <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-900/40 px-2 py-0.5 rounded-full border border-emerald-800/40">
              {discountPercent}% OFF
            </span>
          </div>
        ) : (
          <form onSubmit={handleApplyPromo} className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Possui cupom de desconto?"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs font-medium text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 uppercase tracking-wider"
              />
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer shrink-0"
              >
                Aplicar
              </button>
            </div>
            {promoError && (
              <p className="text-[10px] font-bold text-rose-400 mt-1 pl-1">
                {promoError}
              </p>
            )}
            <p className="text-[10px] text-slate-500 font-medium pl-1">
              Dica: Experimente o cupom <span className="font-bold text-slate-400">TICKET100</span> ou <span className="font-bold text-slate-400">DESCONTO10</span>
            </p>
          </form>
        )}
      </div>

      {/* Final Total */}
      <div className="pt-5 border-t border-slate-800 flex items-baseline justify-between">
        <span className="text-sm font-bold text-slate-300">Total</span>
        <div className="text-right">
          <p className="font-sans font-black text-2xl text-emerald-400 leading-none">
            {formatPrice(total)}
          </p>
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-1.5">
            Sem cobranças extras adicionais
          </p>
        </div>
      </div>
    </div>
  );
}
