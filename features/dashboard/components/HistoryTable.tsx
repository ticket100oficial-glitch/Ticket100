'use client';

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  FileSpreadsheet,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockTransactions } from '../mocks/dashboardMock';
import { PurchaseTransaction } from '../types';

export default function HistoryTable() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  // Pagination State (simulated)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const handleSort = (field: 'date' | 'amount') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  // Filter & sort list
  const processedTransactions = useMemo(() => {
    let list = [...mockTransactions];

    // Filter
    if (searchQuery) {
      list = list.filter((tx) => 
        tx.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    list.sort((a, b) => {
      if (sortField === 'date') {
        // Simple string parsing for format DD/MM/YYYY
        const dateA = a.date.split('/').reverse().join('-');
        const dateB = b.date.split('/').reverse().join('-');
        return sortOrder === 'asc' ? dateA.localeCompare(dateB) : dateB.localeCompare(dateA);
      } else {
        // Amount sorting (removing 'R$ ' and formatting)
        const valA = parseFloat(a.amount.replace('R$ ', '').replace(',', '.'));
        const valB = parseFloat(b.amount.replace('R$ ', '').replace(',', '.'));
        return sortOrder === 'asc' ? valA - valB : valB - valA;
      }
    });

    return list;
  }, [searchQuery, sortField, sortOrder]);

  // Paginated chunk
  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return processedTransactions.slice(startIndex, startIndex + itemsPerPage);
  }, [processedTransactions, currentPage]);

  const totalPages = Math.ceil(processedTransactions.length / itemsPerPage) || 1;

  const handleExportCSV = () => {
    alert('Exportando extrato financeiro em formato CSV (Excel/Sheets)...\nO download do seu relatório Ticket100-Financeiro.csv iniciará em instantes.');
  };

  const handleDownloadInvoice = (txId: string) => {
    alert(`Preparando recibo fiscal para a transação ${txId}...\nSeu recibo foi gerado com sucesso.`);
  };

  return (
    <div className="space-y-8">
      
      {/* Page Title & Context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Histórico de Compras</h1>
          <p className="text-sm font-semibold text-slate-500">
            Acompanhe o extrato detalhado de pagamentos, status de faturamento e faça download dos recibos fiscais.
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer select-none shrink-0"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
          <span>Exportar Extrato</span>
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 border border-slate-100 rounded-2xl shadow-sm">
        {/* Sorting options buttons */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono mr-1.5">Ordenar por:</span>
          <button
            onClick={() => handleSort('date')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer select-none ${
              sortField === 'date' 
                ? 'bg-slate-900 border-slate-900 text-white' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>Data</span>
            <ArrowUpDown className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleSort('amount')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer select-none ${
              sortField === 'amount' 
                ? 'bg-slate-900 border-slate-900 text-white' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>Valor</span>
            <ArrowUpDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Search input bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Pesquisar por transação ou evento..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // reset page on search
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-slate-400 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Modern responsive table */}
      <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">ID Transação</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Evento</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Data</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Valor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Método</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono text-center">Recibo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence mode="popLayout">
                {paginatedTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                      <div className="space-y-2">
                        <Info className="w-7 h-7 mx-auto text-slate-300" />
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nenhuma transação localizada</p>
                        <p className="text-xs text-slate-400">Tente buscar por termos mais genéricos ou compre novos ingressos.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedTransactions.map((tx) => {
                    const isApproved = tx.status === 'Aprovado';
                    const isRefunded = tx.status === 'Estornado';
                    
                    return (
                      <tr 
                        key={tx.id}
                        className="hover:bg-slate-50/40 transition-colors text-xs font-semibold text-slate-600"
                      >
                        {/* Transaction ID */}
                        <td className="px-6 py-4.5 font-mono text-slate-900 font-bold whitespace-nowrap">
                          {tx.id}
                        </td>
                        
                        {/* Event Title */}
                        <td className="px-6 py-4.5 font-extrabold text-slate-900 max-w-[220px] truncate uppercase">
                          {tx.eventTitle}
                        </td>
                        
                        {/* Date */}
                        <td className="px-6 py-4.5 whitespace-nowrap">
                          {tx.date}
                        </td>
                        
                        {/* Amount */}
                        <td className="px-6 py-4.5 font-extrabold text-slate-900 whitespace-nowrap">
                          {tx.amount}
                        </td>
                        
                        {/* Payment Method */}
                        <td className="px-6 py-4.5 text-slate-500 truncate max-w-[160px]">
                          {tx.paymentMethod}
                        </td>
                        
                        {/* Status Badge */}
                        <td className="px-6 py-4.5 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            isApproved 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                              : isRefunded 
                              ? 'bg-amber-50 text-amber-700 border-amber-100' 
                              : 'bg-slate-50 text-slate-600 border-slate-100'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              isApproved ? 'bg-emerald-500' : isRefunded ? 'bg-amber-500' : 'bg-slate-400'
                            }`} />
                            {tx.status}
                          </span>
                        </td>
                        
                        {/* Download invoice icon button */}
                        <td className="px-6 py-4.5 text-center whitespace-nowrap">
                          <button
                            onClick={() => handleDownloadInvoice(tx.id)}
                            className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
                            title="Baixar comprovante de compra"
                          >
                            <Download className="w-4 h-4 mx-auto" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination bar controls */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4 text-xs font-bold text-slate-500">
          <div>
            <span>Exibindo </span>
            <span className="text-slate-900">{paginatedTransactions.length}</span>
            <span> de </span>
            <span className="text-slate-900">{processedTransactions.length}</span>
            <span> transações</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1.5 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-slate-700">
              Pág. {currentPage} de {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
