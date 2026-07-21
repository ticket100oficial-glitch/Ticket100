'use client';

import React from 'react';
import { Minus, Plus, Ticket } from 'lucide-react';
import { CheckoutLot } from '../types';

interface CheckoutTicketProps {
  lots: CheckoutLot[];
  selectedLotId: string;
  onSelectLot: (id: string) => void;
  quantity: number;
  onUpdateQuantity: (qty: number) => void;
}

export default function CheckoutTicket({
  lots,
  selectedLotId,
  onSelectLot,
  quantity,
  onUpdateQuantity,
}: CheckoutTicketProps) {
  const selectedLot = lots.find((l) => l.id === selectedLotId) || lots[0];

  const handleDecrease = () => {
    if (quantity > 1) {
      onUpdateQuantity(quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (quantity < selectedLot.availableQty) {
      onUpdateQuantity(quantity + 1);
    }
  };

  const formatPrice = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
      <div className="flex items-center gap-2 pb-1">
        <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg">
          <Ticket className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-base text-slate-900">Selecione seu Ingresso</h3>
          <p className="text-xs text-slate-500 font-medium">Selecione o lote desejado e a quantidade de ingressos.</p>
        </div>
      </div>

      {/* Lot Selection List */}
      <div className="space-y-3">
        {lots.map((lot) => {
          const isSelected = lot.id === selectedLotId;
          return (
            <button
              key={lot.id}
              type="button"
              onClick={() => onSelectLot(lot.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/10 shadow-sm'
                  : 'border-slate-100 hover:border-slate-200 bg-white hover:bg-slate-50/30'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-300'
                      }`}
                    >
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <span className={`font-sans font-bold text-sm ${isSelected ? 'text-emerald-900' : 'text-slate-800'}`}>
                      {lot.name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-normal leading-relaxed pl-6">
                    {lot.description}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-sans font-extrabold text-sm text-slate-900">
                    {formatPrice(lot.price)}
                  </p>
                  <p className="text-[10px] text-amber-600 font-bold uppercase tracking-wider mt-0.5">
                    {lot.availableQty} restando
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Quantity & Subtotal controls for current selection */}
      <div className="pt-5 border-t border-slate-50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Quantity Controls */}
        <div className="flex items-center justify-between sm:justify-start gap-4">
          <span className="text-xs font-bold text-slate-600">Quantidade:</span>
          <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50 shadow-sm">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={quantity <= 1}
              className="p-2.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5 stroke-[3]" />
            </button>
            <span className="px-4 font-sans font-extrabold text-sm text-slate-900 select-none">
              {quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              disabled={quantity >= selectedLot.availableQty}
              className="p-2.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* Subtotal Display */}
        <div className="flex items-center justify-between sm:justify-end gap-3 text-right">
          <span className="text-xs font-bold text-slate-600">Subtotal:</span>
          <p className="font-sans font-black text-lg text-slate-900">
            {formatPrice(selectedLot.price * quantity)}
          </p>
        </div>
      </div>
    </div>
  );
}
