'use client';

import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  HelpCircle,
  PiggyBank,
  Percent,
  Wallet,
  Sparkles,
  X,
  CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockFinancialMetric } from '../mocks/organizerMock';

// Pure ID Generator helper defined outside of the React Component
function generateWithdrawalId() {
  return `WTH-${Math.floor(Math.random() * 9000) + 1000}`;
}

export default function OrganizerFinancial() {
  const [metric, setMetric] = useState(mockFinancialMetric);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [pixKeyType, setPixKeyType] = useState('CNPJ');
  const [pixKeyValue, setPixKeyValue] = useState('45.123.456/0001-89');
  const [withdrawAmount, setWithdrawAmount] = useState('10000');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleWithdrawRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(withdrawAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert('Por favor, informe um valor numérico de saque válido!');
      return;
    }
    if (amountNum > metric.availableBalance / 100) {
      alert('Saldo disponível insuficiente para realizar este saque!');
      return;
    }

    // Process simulated withdraw and update balance metrics
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const newRequest = {
      id: generateWithdrawalId(),
      date: formattedDate,
      amount: amountNum * 100, // Cents
      status: 'Em Processamento' as const,
      pixKey: `${pixKeyType}: ${pixKeyValue}`
    };

    setMetric(prev => ({
      ...prev,
      availableBalance: prev.availableBalance - (amountNum * 100),
      recentWithdrawals: [newRequest, ...prev.recentWithdrawals]
    }));

    setIsWithdrawModalOpen(false);
    triggerToast(`Solicitação de Saque de R$ ${amountNum.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} efetuada com sucesso!`);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-8 max-w-7xl">
      
      {/* High-fidelity toast alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 bg-slate-900 text-white border border-slate-800 rounded-xl px-5 py-3.5 shadow-2xl flex items-center gap-2.5 z-50 text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Financeiro & Saques</h1>
          <p className="text-sm font-semibold text-slate-500">
            Gerencie seus recebíveis, solicite saques diretos via PIX para sua conta jurídica e acompanhe repasses.
          </p>
        </div>
        <button
          onClick={() => setIsWithdrawModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-slate-100 shrink-0 self-start md:self-auto cursor-pointer"
        >
          <ArrowUpRight className="w-4 h-4 stroke-[2.5px]" />
          <span>Solicitar Saque (PIX)</span>
        </button>
      </div>

      {/* Financial Bento Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Available for payout */}
        <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Saldo Disponível</span>
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600">
              <Wallet className="w-4 h-4 stroke-[2.5px]" />
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <p className="text-2xl font-black text-slate-950 tracking-tight">
              R$ {(metric.availableBalance / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] font-semibold text-slate-400">Liberado para transferência instantânea via PIX</p>
          </div>
        </div>

        {/* Future payouts pending release */}
        <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Saldo Futuro (A Receber)</span>
            <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100 text-blue-600">
              <Clock className="w-4 h-4 stroke-[2.5px]" />
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <p className="text-2xl font-black text-slate-950 tracking-tight">
              R$ {(metric.pendingBalance / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] font-semibold text-slate-400">Vendas que serão liberadas conforme D+14 da compra</p>
          </div>
        </div>

        {/* Fees simulation details */}
        <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Taxas Retidas (10%)</span>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-500">
              <Percent className="w-4 h-4 stroke-[2.5px]" />
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <p className="text-2xl font-black text-slate-950 tracking-tight">
              R$ {(metric.totalFees / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] font-semibold text-slate-400">Tarifas de serviço retidas pelo uso do Ticket100</p>
          </div>
        </div>

      </div>

      {/* Recent Withdrawals table list */}
      <div className="space-y-4">
        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Últimas Solicitações de Saque</h3>
        
        <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-150 text-slate-500 text-[10px] font-black uppercase tracking-wider">
                  <th className="p-4 md:px-6">Código do Saque</th>
                  <th className="p-4 md:px-6">Data da Solicitação</th>
                  <th className="p-4 md:px-6">Dados Bancários / PIX</th>
                  <th className="p-4 md:px-6 text-right">Valor Solicitado</th>
                  <th className="p-4 md:px-6 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                {metric.recentWithdrawals.map((wth) => (
                  <tr key={wth.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="p-4 md:px-6 font-black text-slate-950 uppercase">{wth.id}</td>
                    <td className="p-4 md:px-6 text-slate-400 font-medium">{wth.date}</td>
                    <td className="p-4 md:px-6 font-bold text-slate-800">{wth.pixKey}</td>
                    <td className="p-4 md:px-6 text-right font-black text-slate-950">
                      R$ {(wth.amount / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 md:px-6 text-center whitespace-nowrap">
                      {wth.status === 'Concluído' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-extrabold uppercase bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full">
                          <CheckCircle2 className="w-3 h-3 stroke-[2.5px]" />
                          <span>Concluído</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-extrabold uppercase bg-amber-50 text-amber-700 border border-amber-100 rounded-full">
                          <Clock className="w-3 h-3 animate-pulse" />
                          <span>Em Processamento</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* WITHDRAW REQUEST FLOATING MODAL */}
      <AnimatePresence>
        {isWithdrawModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-2xl max-w-md w-full relative space-y-6"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsWithdrawModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Header */}
              <div className="space-y-1.5 text-center">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-900">
                  <PiggyBank className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-slate-950 uppercase text-sm tracking-wide">Solicitar Saque de Saldo</h3>
                <p className="text-xs text-slate-400 font-semibold leading-normal">
                  Transfira seu saldo disponível direto para sua conta vinculada através de chaves PIX cadastradas.
                </p>
              </div>

              {/* Form block */}
              <form onSubmit={handleWithdrawRequest} className="space-y-4">
                
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Saldo Máximo Disponível:</span>
                  <span className="text-emerald-700">R$ {(metric.availableBalance / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500">Valor para Saque (R$)</label>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-500">Tipo de Chave</label>
                    <select
                      value={pixKeyType}
                      onChange={(e) => setPixKeyType(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold outline-none transition-all"
                    >
                      <option value="CNPJ">CNPJ</option>
                      <option value="E-mail">E-mail</option>
                      <option value="Celular">Celular</option>
                      <option value="Chave Aleatória">Chave Aleatória</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-500">Chave PIX</label>
                    <input
                      type="text"
                      value={pixKeyValue}
                      onChange={(e) => setPixKeyValue(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-3.5">
                  <button
                    type="button"
                    onClick={() => setIsWithdrawModalOpen(false)}
                    className="px-4 py-2.5 bg-white hover:bg-slate-50 border rounded-xl text-xs font-bold text-slate-500 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase cursor-pointer shadow-md"
                  >
                    Confirmar Saque
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
