'use client';

import React, { useTransition } from 'react';
import Link from 'next/link';
import Header from '@/components/home/header';
import Footer from '@/components/home/footer';
import EventCard from '@/components/event/event-card';
import { destaqueEvents } from '@/components/home/mock-data';

// Checkout Feature Imports
import CheckoutEventCard from '@/features/checkout/components/CheckoutEventCard';
import CheckoutTicket from '@/features/checkout/components/CheckoutTicket';
import BuyerForm from '@/features/checkout/components/BuyerForm';
import OrderSummary from '@/features/checkout/components/OrderSummary';
import PaymentMethods from '@/features/checkout/components/PaymentMethods';
import SecurityInfo from '@/features/checkout/components/SecurityInfo';
import OrganizerInfo from '@/features/checkout/components/OrganizerInfo';
import CheckoutFooter from '@/features/checkout/components/CheckoutFooter';
import { useCheckout } from '@/features/checkout/hooks/useCheckout';
import { mockCheckoutEvent, mockCheckoutLots, mockPaymentMethods } from '@/features/checkout/mocks';
import { CheckCircle2, ShoppingBag, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';

export default function CheckoutPage() {
  const {
    selectedLotId,
    quantity,
    paymentMethod,
    discountPercent,
    buyerData,
    isSubmitting,
    orderCompleted,
    selectedLot,
    handleSelectLot,
    handleUpdateQuantity,
    setPaymentMethod,
    handleApplyPromoCode,
    handleUpdateBuyerData,
    executeCheckout,
    resetCheckout,
  } = useCheckout();

  const [_, startTransition] = useTransition();

  const handleFinishPurchase = () => {
    // Basic frontend verification of buyer details
    if (!buyerData.name || !buyerData.email || !buyerData.phone || !buyerData.cpf) {
      // Scroll to the buyer form if incomplete
      const element = document.getElementById('buyer-form-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      alert('Por favor, preencha todos os dados do comprador para prosseguir.');
      return;
    }
    
    startTransition(async () => {
      await executeCheckout();
    });
  };

  const formattedValue = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // Filter 4 related events (excluding current d1 if present, but here just take 4 events)
  const relatedEvents = destaqueEvents.slice(0, 4);

  return (
    <main className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-500/30 selection:text-emerald-950">
      {/* 1. Header Navigation */}
      <Header />

      <div className="pt-24 sm:pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {orderCompleted ? (
            /* --- SUCCESS CONFIRMATION STATE --- */
            <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl p-8 sm:p-10 text-center space-y-6 my-8 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
              </div>
              
              <div className="space-y-2">
                <p className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest font-mono">
                  Compra Finalizada com Sucesso!
                </p>
                <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-tight">
                  Seu ingresso está garantido!
                </h1>
                <p className="text-sm font-medium text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Enviamos os detalhes da transação e o ingresso digital para o e-mail cadastrado: <span className="font-bold text-slate-700">{buyerData.email}</span>.
                </p>
              </div>

              {/* Order Info Summary */}
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100/50 text-left space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Comprador</span>
                  <span className="text-xs font-bold text-slate-800">{buyerData.name}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Evento</span>
                  <span className="text-xs font-bold text-slate-800 truncate max-w-[200px]">{mockCheckoutEvent.title}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Ingresso</span>
                  <span className="text-xs font-bold text-slate-800">{selectedLot.name}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Quantidade</span>
                  <span className="text-xs font-bold text-slate-800">{quantity}x</span>
                </div>
                <div className="flex justify-between items-center pt-1 font-bold text-sm">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Valor Pago</span>
                  <span className="text-emerald-600 font-black text-base">
                    {formattedValue((selectedLot.price * quantity * 1.10) * (1 - discountPercent / 100))}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={resetCheckout}
                  type="button"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-3 border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold rounded-xl text-xs transition-colors cursor-pointer bg-white"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Voltar para o Checkout
                </button>
                <Link
                  href="/"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs transition-all cursor-pointer shadow-sm"
                >
                  Ir para a Home
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            /* --- IN-PROGRESS CHECKOUT FLOW STATE --- */
            <div className="space-y-8">
              
              {/* Checkout Title Header */}
              <div className="pb-6 border-b border-slate-100 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                    Checkout Seguro
                  </h1>
                  <p className="text-sm text-slate-500 font-semibold flex items-center gap-1.5">
                    <ShoppingBag className="w-4 h-4 text-emerald-600" />
                    Finalize sua reserva de ingressos em poucos cliques.
                  </p>
                </div>
                <Link
                  href="/"
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Voltar para eventos
                </Link>
              </div>

              {/* Main Checkout Columns Grid Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* LEFT COLUMN: Checkout Actions and Details Forms */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* Section 2: Informações do Evento */}
                  <CheckoutEventCard event={mockCheckoutEvent} />

                  {/* Section 3: Lote Selecionado */}
                  <CheckoutTicket
                    lots={mockCheckoutLots}
                    selectedLotId={selectedLotId}
                    onSelectLot={handleSelectLot}
                    quantity={quantity}
                    onUpdateQuantity={handleUpdateQuantity}
                  />

                  {/* Section 4: Dados do Comprador */}
                  <div id="buyer-form-section">
                    <BuyerForm
                      onSubmit={(data) => handleUpdateBuyerData(data)}
                      initialValues={buyerData}
                    />
                  </div>

                  {/* Section 6: Forma de Pagamento */}
                  <PaymentMethods
                    methods={mockPaymentMethods}
                    selectedMethod={paymentMethod}
                    onSelectMethod={setPaymentMethod}
                  />

                  {/* Section 7: Informações Importantes (Security info) */}
                  <SecurityInfo />

                </div>

                {/* RIGHT COLUMN: Sticky Order Summary & Checkout Trigger */}
                <div className="lg:col-span-4 space-y-4">
                  
                  <OrderSummary
                    ticketName={selectedLot.name}
                    ticketPrice={selectedLot.price}
                    quantity={quantity}
                    discountPercent={discountPercent}
                    onApplyPromoCode={handleApplyPromoCode}
                  />

                  {/* Section 8: Botão Principal "Finalizar Compra" */}
                  <button
                    onClick={handleFinishPurchase}
                    disabled={isSubmitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-75 disabled:cursor-not-allowed text-white font-extrabold text-sm py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-600/10 hover:shadow-lg hover:shadow-emerald-600/20 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Processando compra segura...</span>
                      </>
                    ) : (
                      <>
                        <span>Finalizar Compra</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-center text-slate-400 font-medium px-4 leading-relaxed">
                    Ao finalizar esta compra, você concorda com nossos <span className="underline hover:text-slate-600 cursor-pointer">Termos de Serviço</span> e <span className="underline hover:text-slate-600 cursor-pointer">Política de Cancelamento</span>.
                  </p>

                </div>

              </div>

              {/* Section 6: Informações do organizador */}
              <div className="pt-4">
                <OrganizerInfo />
              </div>

              {/* Section 7: Eventos relacionados */}
              <div className="pt-8 border-t border-slate-100 space-y-6">
                <div>
                  <h3 className="font-sans font-extrabold text-xl text-slate-900 tracking-tight">
                    Experiências Relacionadas em Destaque
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Quem garantiu ingressos para este evento também demonstrou interesse nestas atrações.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {relatedEvents.map((ev) => (
                    <EventCard
                      key={ev.id}
                      id={ev.id}
                      image={ev.image}
                      category={ev.category}
                      title={ev.title}
                      city={ev.city}
                      date={ev.date}
                      price={ev.price}
                      badge={ev.badge}
                      badgeColor={ev.badgeColor}
                    />
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>
      </div>

      {/* Checkout Minimal Custom Footer */}
      <CheckoutFooter />

      {/* Main reusable standard Footer */}
      <Footer />
    </main>
  );
}
