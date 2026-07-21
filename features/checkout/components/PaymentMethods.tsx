'use client';

import React, { useState } from 'react';
import { CreditCard, QrCode, Wallet, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PaymentMethodType, PaymentMethodOption } from '../types';

interface PaymentMethodsProps {
  methods: PaymentMethodOption[];
  selectedMethod: PaymentMethodType;
  onSelectMethod: (method: PaymentMethodType) => void;
}

export default function PaymentMethods({
  methods,
  selectedMethod,
  onSelectMethod,
}: PaymentMethodsProps) {
  // Input fields for card option
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Helper masks for credit/debit card fields
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    // Split into 4-digit groups
    value = value.match(/.{1,4}/g)?.join(' ') || value;
    setCardNumber(value);
  };

  const handleCardExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setCardExpiry(value);
  };

  const handleCardCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 4) {
      setCardCvv(value);
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'QrCode':
        return <QrCode className="w-5 h-5" />;
      case 'CreditCard':
        return <CreditCard className="w-5 h-5" />;
      case 'Wallet':
        return <Wallet className="w-5 h-5" />;
      default:
        return <CreditCard className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
      <div className="flex items-center gap-2 pb-1">
        <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-base text-slate-900">Método de Pagamento</h3>
          <p className="text-xs text-slate-500 font-medium">Selecione como deseja pagar pelo seu ingresso de forma segura.</p>
        </div>
      </div>

      {/* Grid of selectable payment options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {methods.map((method) => {
          const isSelected = method.id === selectedMethod;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelectMethod(method.id)}
              className={`p-4 rounded-xl border text-left flex flex-col justify-between h-32 transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/10 shadow-sm'
                  : 'border-slate-100 hover:border-slate-200 bg-white hover:bg-slate-50/30'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div className={`p-2 rounded-lg ${isSelected ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-50 text-slate-500'}`}>
                  {renderIcon(method.iconName)}
                </div>
                {isSelected && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                )}
              </div>
              <div>
                <p className={`font-sans font-extrabold text-sm ${isSelected ? 'text-emerald-900' : 'text-slate-800'}`}>
                  {method.title}
                </p>
                <p className="text-[10px] text-slate-400 font-medium leading-normal mt-0.5 line-clamp-2">
                  {method.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Dynamic Detail Sections Based on Selected Payment Method */}
      {selectedMethod === 'pix' && (
        <div className="p-4 bg-emerald-50/20 border border-emerald-100/50 rounded-xl space-y-2 animate-fade-in">
          <h4 className="font-sans font-bold text-xs text-emerald-900 flex items-center gap-1.5">
            <QrCode className="w-4 h-4 text-emerald-600" />
            Pagamento instantâneo via PIX
          </h4>
          <p className="text-xs text-emerald-700/80 leading-relaxed font-medium">
            Ao finalizar, um código QR e uma chave copia e cola serão gerados para o pagamento. O processamento é instantâneo e seu ingresso digital será liberado na hora.
          </p>
        </div>
      )}

      {(selectedMethod === 'credit_card' || selectedMethod === 'debit_card') && (
        <div className="p-5 border border-slate-100 bg-slate-50/50 rounded-xl space-y-4 animate-fade-in">
          <h4 className="font-sans font-bold text-xs text-slate-800 flex items-center gap-1.5">
            <CreditCard className="w-4 h-4 text-slate-500" />
            Dados do Cartão de {selectedMethod === 'credit_card' ? 'Crédito' : 'Débito'}
          </h4>

          <div className="space-y-3">
            {/* Card Number */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                Número do Cartão
              </label>
              <input
                type="text"
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChange={handleCardNumberChange}
                className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 placeholder-slate-400"
              />
            </div>

            {/* Holder Name */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                Nome Impresso no Cartão
              </label>
              <input
                type="text"
                placeholder="COMO CONSTA NO CARTÃO"
                value={cardName}
                onChange={(e) => setCardName(e.target.value.toUpperCase())}
                className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 placeholder-slate-400 uppercase tracking-wider"
              />
            </div>

            {/* Expiry and CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Validade
                </label>
                <input
                  type="text"
                  placeholder="MM/AA"
                  value={cardExpiry}
                  onChange={handleCardExpiryChange}
                  className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 placeholder-slate-400"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  CVV / Cód. Segurança
                </label>
                <input
                  type="password"
                  maxLength={4}
                  placeholder="123"
                  value={cardCvv}
                  onChange={handleCardCvvChange}
                  className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 placeholder-slate-400"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
