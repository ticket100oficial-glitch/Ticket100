'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  Plus, 
  Trash2, 
  Upload, 
  Calendar, 
  MapPin, 
  Info,
  DollarSign,
  Eye,
  Sparkles,
  Map,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockOrganizerEvents } from '../mocks/organizerMock';

// Define the steps structure
const STEPS = [
  { number: 1, label: 'Gerais', desc: 'Informações Básicas' },
  { number: 2, label: 'Data & Local', desc: 'Onde & Quando' },
  { number: 3, label: 'Banner', desc: 'Identidade Visual' },
  { number: 4, label: 'Lotes', desc: 'Preço & Carga' },
  { number: 5, label: 'Ajustes', desc: 'Visibilidade' },
  { number: 6, label: 'Revisão', desc: 'Publicar' },
];

interface CreateEventStepperProps {
  initialEventId?: string;
}

export default function CreateEventStepper({ initialEventId }: CreateEventStepperProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // Find the event to edit if initialEventId is provided
  const match = initialEventId 
    ? mockOrganizerEvents.find(e => e.id === initialEventId) 
    : null;

  const [isEditing] = useState(!!match);

  // Form states consolidated
  const [title, setTitle] = useState(match?.title || '');
  const [category, setCategory] = useState(match?.category || 'Shows');
  const [descriptionShort, setDescriptionShort] = useState(match?.descriptionShort || '');
  const [descriptionFull, setDescriptionFull] = useState(match?.descriptionFull || '');
  
  const [date, setDate] = useState(match?.date || '');
  const [time, setTime] = useState(match?.time || '');
  const [city, setCity] = useState(match?.city || '');
  const [address, setAddress] = useState(match?.address || '');
  const [cep, setCep] = useState('');
  const [showMapSim, setShowMapSim] = useState(false);

  const [bannerUrl, setBannerUrl] = useState<string>(match?.image || '');
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);

  // Ticket Lots list
  const [lots, setLots] = useState<Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    qty: number;
    startDate: string;
    endDate: string;
  }>>([
    {
      id: 'lot-1',
      name: 'Lote 1 - Meia Estudante',
      description: 'Obrigatória apresentação de comprovante estudantil na portaria.',
      price: 50,
      qty: 100,
      startDate: '2026-07-21',
      endDate: '2026-08-20'
    },
    {
      id: 'lot-2',
      name: 'Lote 1 - Pista Inteira',
      description: 'Acesso individual geral de pista.',
      price: 100,
      qty: 200,
      startDate: '2026-07-21',
      endDate: '2026-08-20'
    }
  ]);

  // Visibilities and extras
  const [isPublic, setIsPublic] = useState(true);
  const [manualApproval, setManualApproval] = useState(false);
  const [featuredEvent, setFeaturedEvent] = useState(false);

  // Success state alert trigger
  const [showToast, setShowToast] = useState(false);

  const handleNextStep = () => {
    if (currentStep < 6) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleAddLot = () => {
    const newLot = {
      id: `lot-${Date.now()}`,
      name: `Lote ${lots.length + 1} - Pista`,
      description: 'Acesso individual padrão.',
      price: 120,
      qty: 150,
      startDate: date || '2026-07-21',
      endDate: date || '2026-08-20'
    };
    setLots([...lots, newLot]);
  };

  const handleRemoveLot = (id: string) => {
    if (lots.length <= 1) {
      alert('Seu evento precisa ter pelo menos um lote de ingresso para ser publicado!');
      return;
    }
    setLots(lots.filter(l => l.id !== id));
  };

  const handleUpdateLotField = (id: string, field: string, value: any) => {
    setLots(lots.map(l => l.id === id ? { ...l, [field]: value } : l));
  };

  const handlePublish = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      router.push('/dashboard/organizador/eventos');
    }, 2500);
  };

  const handleMockImageUpload = () => {
    // Generate a random high-quality seed image
    const seedId = Math.floor(Math.random() * 1000);
    setBannerUrl(`https://picsum.photos/seed/event-${seedId}/800/500`);
  };

  const handleAddGalleryPlaceholder = () => {
    const seedId = Math.floor(Math.random() * 1000) + 10;
    setGalleryUrls([...galleryUrls, `https://picsum.photos/seed/gallery-${seedId}/400/300`]);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      
      {/* Toast alert confirmation */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 right-6 bg-slate-900 border border-slate-800 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 z-50 max-w-sm"
          >
            <div className="bg-emerald-500 p-1 rounded-full text-white shrink-0">
              <Check className="w-4 h-4 stroke-[3px]" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider">
                {isEditing ? 'Alterações Salvas' : 'Evento Publicado!'}
              </p>
              <p className="text-[11px] font-semibold text-slate-300 leading-normal mt-0.5">
                {isEditing 
                  ? 'As edições do seu evento foram consolidadas com sucesso!' 
                  : 'Parabéns! Seu novo evento está no ar e pronto para receber compras.'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Title block */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
          {isEditing ? 'Editar Evento' : 'Criar Novo Evento'}
        </h1>
        <p className="text-sm font-semibold text-slate-500">
          {isEditing 
            ? 'Atualize as datas, informações e valores de lotes do seu evento de forma segura.' 
            : 'Siga o passo a passo simplificado para estruturar e publicar seu evento de forma profissional.'}
        </p>
      </div>

      {/* Stepper Progress Visualizer */}
      <div className="bg-white border border-slate-150 rounded-2xl p-4 md:p-6 shadow-sm">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {STEPS.map((step) => {
            const isActive = currentStep === step.number;
            const isCompleted = currentStep > step.number;
            return (
              <div 
                key={step.number} 
                className={`flex items-center gap-3 p-2.5 rounded-xl border transition-all ${
                  isActive 
                    ? 'border-slate-950 bg-slate-50/50' 
                    : isCompleted 
                      ? 'border-emerald-100 bg-emerald-50/30' 
                      : 'border-slate-100 bg-white'
                }`}
              >
                <div className={`w-6 h-6 rounded-lg font-black text-xs flex items-center justify-center shrink-0 transition-colors ${
                  isActive 
                    ? 'bg-slate-900 text-white' 
                    : isCompleted 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-slate-100 text-slate-400'
                }`}>
                  {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[2.5px]" /> : step.number}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold text-slate-900 uppercase leading-none truncate">{step.label}</p>
                  <p className="text-[9px] font-semibold text-slate-400 mt-0.5 truncate">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Step Forms Block */}
      <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.15 }}
            className="space-y-6"
          >
            
            {/* STEP 1: GENERAL INFO */}
            {currentStep === 1 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Etapa 1: Informações Gerais</h3>
                  <p className="text-xs text-slate-400 font-semibold">Insira o título do evento, a categoria e as descrições de divulgação.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Nome do Evento</label>
                    <input
                      type="text"
                      placeholder="Ex: Workshop Avançado de Design Systems"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold placeholder:text-slate-400 transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Categoria</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold transition-all outline-none"
                    >
                      <option value="Shows">Shows</option>
                      <option value="Festivais">Festivais</option>
                      <option value="Gastronomia">Gastronomia</option>
                      <option value="Workshops">Workshops</option>
                      <option value="Teatro">Teatro & Comédia</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Descrição Curta (Subtítulo)</label>
                  <input
                    type="text"
                    placeholder="Uma frase marcante de resumo para os cards de destaque..."
                    value={descriptionShort}
                    onChange={(e) => setDescriptionShort(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold placeholder:text-slate-400 transition-all outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Descrição Completa</label>
                  <textarea
                    rows={5}
                    placeholder="Escreva detalhadamente o cronograma, atrações principais, restrições e regras do seu evento..."
                    value={descriptionFull}
                    onChange={(e) => setDescriptionFull(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold placeholder:text-slate-400 transition-all outline-none resize-none"
                  />
                </div>
              </div>
            )}

            {/* STEP 2: DATE AND LOCAL */}
            {currentStep === 2 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Etapa 2: Data & Localização</h3>
                  <p className="text-xs text-slate-400 font-semibold">Agende a data/hora e o local exato da realização do seu evento.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Data do Evento</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Horário Inicial</label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Cidade - UF</label>
                    <input
                      type="text"
                      placeholder="Ex: São Paulo - SP"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold placeholder:text-slate-400 transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Endereço Completo</label>
                    <input
                      type="text"
                      placeholder="Rua, Número, Bairro, Nome do Estabelecimento..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold placeholder:text-slate-400 transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">CEP</label>
                    <input
                      type="text"
                      placeholder="00000-000"
                      value={cep}
                      onChange={(e) => setCep(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold placeholder:text-slate-400 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Google Maps optional simulator */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setShowMapSim(!showMapSim)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-[11px] font-extrabold uppercase transition-all cursor-pointer"
                  >
                    <Map className="w-3.5 h-3.5" />
                    <span>{showMapSim ? 'Ocultar Visualizador do Google Maps' : 'Configurar Google Maps'}</span>
                  </button>

                  <AnimatePresence>
                    {showMapSim && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 bg-slate-50 border border-slate-200 rounded-2xl p-4 overflow-hidden space-y-3"
                      >
                        <div className="h-40 bg-slate-200 rounded-xl relative flex items-center justify-center text-center">
                          <MapPin className="w-8 h-8 text-[#1A73E8] animate-bounce" />
                          <div className="absolute bottom-3 left-3 bg-white px-2.5 py-1 rounded-lg text-[9px] font-bold text-slate-600 uppercase border">
                            Simulação Google Maps Plataform Ativada
                          </div>
                        </div>
                        <p className="text-[10px] font-semibold text-slate-400 leading-normal">
                          *Em produção real, os dados do endereço preencherão dinamicamente as coordenadas lat/lng com geocodificação integrada para exibição nos bilhetes.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* STEP 3: BANNER */}
            {currentStep === 3 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Etapa 3: Banner & Mídias</h3>
                  <p className="text-xs text-slate-400 font-semibold">Envie a imagem principal de divulgação do seu evento e crie uma galeria secundária.</p>
                </div>

                {/* Banner box */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Banner de Destaque Principal (Proporção sugerida 16:9)</label>
                  
                  {bannerUrl ? (
                    <div className="relative h-60 w-full rounded-2xl overflow-hidden border border-slate-150">
                      <img src={bannerUrl} alt="Banner Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setBannerUrl('')}
                        className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md hover:bg-slate-950 p-2 rounded-full text-white cursor-pointer transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div 
                      onClick={handleMockImageUpload}
                      className="border-2 border-dashed border-slate-200 hover:border-slate-400 rounded-2xl h-52 flex flex-col items-center justify-center gap-3 bg-slate-50/50 hover:bg-slate-50 transition-all cursor-pointer text-center p-6"
                    >
                      <div className="p-3.5 bg-white border rounded-2xl shadow-sm text-slate-400">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-700">Arraste ou clique para carregar o Banner</p>
                        <p className="text-[10px] font-semibold text-slate-400 mt-0.5">Formatos recomendados: PNG, JPG ou WEBP (Max 5MB)</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Gallery component simulation */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Galeria de Fotos do Evento (Opcional)</label>
                    <button
                      type="button"
                      onClick={handleAddGalleryPlaceholder}
                      className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#1A73E8] hover:underline"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Adicionar Imagem à Galeria</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                    {galleryUrls.map((url, i) => (
                      <div key={i} className="relative aspect-video bg-slate-100 rounded-xl overflow-hidden border">
                        <img src={url} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setGalleryUrls(galleryUrls.filter((_, idx) => idx !== i))}
                          className="absolute top-1 right-1 bg-rose-600 hover:bg-rose-700 text-white p-1 rounded-full cursor-pointer"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                    {galleryUrls.length === 0 && (
                      <div className="col-span-full border border-dashed border-slate-200 rounded-xl p-6 text-center text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                        Galeria vazia nesta simulação
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: LOTS ADDER */}
            {currentStep === 4 && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b">
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Etapa 4: Configuração de Lotes</h3>
                    <p className="text-xs text-slate-400 font-semibold">Crie e edite as cargas de bilhetes, vigências e preços de comercialização.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddLot}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase transition-all cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar Novo Lote</span>
                  </button>
                </div>

                {/* Lots repeater block list */}
                <div className="space-y-5">
                  {lots.map((lot, idx) => (
                    <div key={lot.id} className="border border-slate-150 rounded-2xl p-5 bg-slate-50/50 space-y-4 relative group">
                      
                      {/* Trash lot buttons */}
                      <button
                        type="button"
                        onClick={() => handleRemoveLot(lot.id)}
                        className="absolute top-4 right-4 bg-white border border-rose-100 hover:bg-rose-50 text-rose-600 p-2 rounded-xl cursor-pointer shadow-sm transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-md bg-slate-900 text-white text-[10px] font-black flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <h4 className="text-xs font-extrabold text-slate-800 uppercase">Lote {idx + 1}</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-2 space-y-1">
                          <label className="text-[9px] font-black uppercase text-slate-500">Nome do Lote</label>
                          <input
                            type="text"
                            value={lot.name}
                            onChange={(e) => handleUpdateLotField(lot.id, 'name', e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:ring-1 focus:ring-slate-900"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-black uppercase text-slate-500">Preço (R$)</label>
                          <input
                            type="number"
                            value={lot.price}
                            onChange={(e) => handleUpdateLotField(lot.id, 'price', parseFloat(e.target.value) || 0)}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:ring-1 focus:ring-slate-900"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-black uppercase text-slate-500">Quantidade de Ingressos</label>
                          <input
                            type="number"
                            value={lot.qty}
                            onChange={(e) => handleUpdateLotField(lot.id, 'qty', parseInt(e.target.value) || 0)}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:ring-1 focus:ring-slate-900"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-[9px] font-black uppercase text-slate-500">Data Inicial das Vendas</label>
                          <input
                            type="date"
                            value={lot.startDate}
                            onChange={(e) => handleUpdateLotField(lot.id, 'startDate', e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:ring-1 focus:ring-slate-900"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-black uppercase text-slate-500">Data Final das Vendas</label>
                          <input
                            type="date"
                            value={lot.endDate}
                            onChange={(e) => handleUpdateLotField(lot.id, 'endDate', e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:ring-1 focus:ring-slate-900"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-black uppercase text-slate-500">Descrição do Lote (Ex: Brinde Inclusivo)</label>
                          <input
                            type="text"
                            value={lot.description}
                            onChange={(e) => handleUpdateLotField(lot.id, 'description', e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:ring-1 focus:ring-slate-900"
                          />
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 5: PRIVATE CONFIGS */}
            {currentStep === 5 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Etapa 5: Visibilidade & Regulamentos</h3>
                  <p className="text-xs text-slate-400 font-semibold">Configure a privacidade do seu evento e opções especiais de faturamento.</p>
                </div>

                <div className="space-y-4 max-w-2xl pt-2">
                  {/* Public or private toggle option */}
                  <div className="flex items-start gap-4 p-4 bg-slate-50 border border-slate-150 rounded-2xl">
                    <input
                      type="radio"
                      name="visibility"
                      id="opt-public"
                      checked={isPublic}
                      onChange={() => setIsPublic(true)}
                      className="mt-1 text-[#1A73E8] focus:ring-[#1A73E8]/20 cursor-pointer"
                    />
                    <label htmlFor="opt-public" className="cursor-pointer select-none">
                      <p className="text-xs font-extrabold text-slate-900 uppercase">Evento Público (Recomendado)</p>
                      <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-0.5">
                        Qualquer visitante poderá buscar e visualizar seu evento no portal do Ticket100, além de indexar no Google de forma automática.
                      </p>
                    </label>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-slate-50 border border-slate-150 rounded-2xl">
                    <input
                      type="radio"
                      name="visibility"
                      id="opt-private"
                      checked={!isPublic}
                      onChange={() => setIsPublic(false)}
                      className="mt-1 text-[#1A73E8] focus:ring-[#1A73E8]/20 cursor-pointer"
                    />
                    <label htmlFor="opt-private" className="cursor-pointer select-none">
                      <p className="text-xs font-extrabold text-slate-900 uppercase">Evento Privado (Restrito)</p>
                      <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-0.5">
                        O evento não constará em pesquisas públicas. Somente pessoas portando o link direto seguro do evento conseguirão comprar.
                      </p>
                    </label>
                  </div>

                  {/* Manual approval simulator checkbox */}
                  <label className="flex items-start gap-3.5 p-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={manualApproval}
                      onChange={(e) => setManualApproval(e.target.checked)}
                      className="mt-0.5 rounded border-slate-200 text-[#1A73E8] focus:ring-[#1A73E8]/20 w-4 h-4 cursor-pointer"
                    />
                    <div>
                      <p className="text-xs font-extrabold text-slate-800 uppercase leading-none">Aprovação Manual de Compras (Exclusividade)</p>
                      <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-1">
                        Cada solicitação de compra de ingresso precisará de validação manual no seu painel para liberar a cobrança e o QR Code.
                      </p>
                    </div>
                  </label>

                  {/* Highlight event simulation */}
                  <label className="flex items-start gap-3.5 p-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={featuredEvent}
                      onChange={(e) => setFeaturedEvent(e.target.checked)}
                      className="mt-0.5 rounded border-slate-200 text-[#1A73E8] focus:ring-[#1A73E8]/20 w-4 h-4 cursor-pointer"
                    />
                    <div>
                      <p className="text-xs font-extrabold text-slate-800 uppercase leading-none">Inscrever Evento em Banner de Destaque</p>
                      <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-1">
                        Submete automaticamente o evento para a curadoria de destaques na tela inicial do portal Ticket100.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            )}

            {/* STEP 6: SUMMARY REVISIONS */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Etapa 6: Revisão dos Dados do Evento</h3>
                  <p className="text-xs text-slate-400 font-semibold">Consolide todas as configurações antes de oficializar o lançamento do evento.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50/50 p-6 rounded-2xl border border-slate-150">
                  
                  {/* Photo summary block */}
                  <div className="space-y-2">
                    <p className="text-[9px] font-black uppercase text-slate-400">Arte Principal</p>
                    <div className="relative aspect-video rounded-xl overflow-hidden border">
                      {bannerUrl ? (
                        <img src={bannerUrl} alt="Banner Preview" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-slate-200 flex items-center justify-center text-[10px] text-slate-400 font-bold uppercase">Sem imagem</div>
                      )}
                    </div>
                  </div>

                  {/* Meta summary block */}
                  <div className="md:col-span-2 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[9px] font-black uppercase text-slate-400">Título do Evento</p>
                        <p className="text-xs font-bold text-slate-800">{title || 'Não preenchido'}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase text-slate-400">Categoria</p>
                        <p className="text-xs font-bold text-slate-800">{category}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase text-slate-400">Data & Hora</p>
                        <p className="text-xs font-bold text-slate-800">{date || 'Não agendado'} às {time || '--:--'}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase text-slate-400">Cidade / Local</p>
                        <p className="text-xs font-bold text-slate-800">{city || 'Não definido'}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t">
                      <p className="text-[9px] font-black uppercase text-slate-400">Descrição Resumida</p>
                      <p className="text-[11px] font-semibold text-slate-600 leading-normal">{descriptionShort || 'Nenhuma descrição adicionada'}</p>
                    </div>
                  </div>

                </div>

                {/* Lots summary listed */}
                <div className="space-y-3">
                  <p className="text-[9px] font-black uppercase text-slate-400">Carga de Ingressos do Evento ({lots.length} Lotes Criados)</p>
                  
                  <div className="border border-slate-150 rounded-xl overflow-hidden">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-wider border-b">
                          <th className="p-3">Nome do Lote</th>
                          <th className="p-3">Preço</th>
                          <th className="p-3">Carga Inicial</th>
                          <th className="p-3">Período de Vendas</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {lots.map((lot) => (
                          <tr key={lot.id} className="text-slate-700 font-semibold">
                            <td className="p-3 font-bold text-slate-900">{lot.name}</td>
                            <td className="p-3">R$ {lot.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                            <td className="p-3">{lot.qty} ingressos</td>
                            <td className="p-3 text-slate-400 text-[11px]">{lot.startDate} a {lot.endDate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Visibility checklist details */}
                <div className="flex items-center gap-6 pt-3 border-t">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase text-slate-500">
                    <div className={`w-2.5 h-2.5 rounded-full ${isPublic ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    <span>Visibilidade: {isPublic ? 'Público' : 'Privado'}</span>
                  </div>
                  {manualApproval && (
                    <span className="text-[10px] font-extrabold uppercase text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
                      Aprovação Manual Requerida
                    </span>
                  )}
                  {featuredEvent && (
                    <span className="text-[10px] font-extrabold uppercase text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-100 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      <span>Inscrito em Destaque</span>
                    </span>
                  )}
                </div>

              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation and Submission actions */}
      <div className="flex items-center justify-between">
        
        {/* Back navigation buttons */}
        <button
          type="button"
          onClick={handlePrevStep}
          disabled={currentStep === 1}
          className={`inline-flex items-center gap-2 px-5 py-3 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-extrabold text-xs uppercase rounded-xl transition-all ${
            currentStep === 1 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Voltar</span>
        </button>

        {/* Forward or publish buttons */}
        {currentStep < 6 ? (
          <button
            type="button"
            onClick={handleNextStep}
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase rounded-xl transition-all cursor-pointer shadow-md"
          >
            <span>Próximo Passo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handlePublish}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1A73E8] hover:bg-blue-600 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-100"
          >
            <Check className="w-4 h-4 stroke-[3px]" />
            <span>{isEditing ? 'Salvar Edições' : 'Publicar Evento'}</span>
          </button>
        )}

      </div>

    </div>
  );
}
