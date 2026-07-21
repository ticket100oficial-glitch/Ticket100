'use client';

import React, { useState } from 'react';
import { 
  Upload, 
  Check, 
  Globe, 
  Instagram, 
  Mail, 
  Phone, 
  User, 
  Facebook,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function OrganizerSettings() {
  const [logoUrl, setLogoUrl] = useState<string>('https://picsum.photos/seed/producer/200/200');
  const [publicName, setPublicName] = useState('Combo Produções & Entretenimento Ltda');
  const [description, setDescription] = useState('Produtora pioneira focada em festivais gastronômicos, workshops tecnológicos corporativos de alta imersão e grandes eventos de entretenimento audiovisual no Sul e Sudeste do Brasil.');
  
  // Contacts
  const [email, setEmail] = useState('suporte@comboprodutora.com.br');
  const [phone, setPhone] = useState('(47) 98877-6655');

  // Social Links
  const [instagram, setInstagram] = useState('combo.producoes');
  const [facebook, setFacebook] = useState('comboprodutora');
  const [website, setWebsite] = useState('www.comboprodutora.com.br');

  const [isToastOpen, setIsToastOpen] = useState(false);

  const handleSaveSettings = () => {
    setIsToastOpen(true);
    setTimeout(() => setIsToastOpen(false), 3000);
  };

  const handleLogoUpload = () => {
    const seedId = Math.floor(Math.random() * 500);
    setLogoUrl(`https://picsum.photos/seed/logo-${seedId}/200/200`);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      
      {/* High-fidelity Toast Alert Notification */}
      <AnimatePresence>
        {isToastOpen && (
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
              <p className="text-xs font-black uppercase tracking-wider">Perfil Atualizado</p>
              <p className="text-[11px] font-semibold text-slate-300 leading-normal mt-0.5">As configurações públicas do seu canal de produtor foram salvas!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Title Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Perfil do Produtor</h1>
        <p className="text-sm font-semibold text-slate-500">
          Personalize a identidade da sua marca, configure seus canais de contato de atendimento e centralize links de divulgação de eventos.
        </p>
      </div>

      <div className="space-y-6">
        
        {/* Logo and branding card */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-950 uppercase text-sm flex items-center gap-2">
              <User className="w-4 h-4 text-slate-400" />
              <span>Logomarca & Branding</span>
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Esta imagem será exibida nos seus ingressos, e-mails de confirmação e na página pública de todos os seus eventos.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-3xl font-black overflow-hidden border-4 border-slate-50 shadow-md">
                <img src={logoUrl} alt="Logo do Organizador" className="w-full h-full object-cover" />
              </div>
              <button
                type="button"
                onClick={handleLogoUpload}
                className="absolute inset-0 bg-slate-950/40 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Upload className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-2 text-center sm:text-left">
              <button
                type="button"
                onClick={handleLogoUpload}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-extrabold uppercase transition-all cursor-pointer"
              >
                Alterar Logomarca
              </button>
              <p className="text-[10px] text-slate-400 font-semibold leading-normal">
                Formatos recomendados: PNG de alta definição, JPG ou WEBP. Imagens quadradas proporcionam melhores encaixes visuais.
              </p>
            </div>
          </div>
        </div>

        {/* Corporate Meta Card info */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-5">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-950 uppercase text-sm flex items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400" />
              <span>Dados Institucionais</span>
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Informações formais do seu canal corporativo para conhecimento do público.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Nome Público / Nome Fantasia</label>
              <input
                type="text"
                value={publicName}
                onChange={(e) => setPublicName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">E-mail Comercial de Suporte</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold outline-none transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Telefone Comercial (WhatsApp)</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Site Oficial / Portal Institucional</label>
              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase text-slate-600 tracking-wider">Biografia Curta do Produtor</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold resize-none outline-none transition-all"
            />
          </div>
        </div>

        {/* Social channels settings */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-5">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-950 uppercase text-sm flex items-center gap-2">
              <Instagram className="w-4 h-4 text-slate-400" />
              <span>Redes Sociais da Marca</span>
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Exibidos como atalhos de conexão no rodapé de todas as suas páginas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-1 focus-within:ring-2 focus-within:ring-slate-900/10 focus-within:border-slate-900 focus-within:bg-white transition-all">
              <Instagram className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
              <span className="text-[11px] font-bold text-slate-400 mr-1 select-none">instagram.com/</span>
              <input
                type="text"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full py-3 bg-transparent text-xs font-semibold outline-none border-none pl-0 focus:ring-0"
              />
            </div>

            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-1 focus-within:ring-2 focus-within:ring-slate-900/10 focus-within:border-slate-900 focus-within:bg-white transition-all">
              <Facebook className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
              <span className="text-[11px] font-bold text-slate-400 mr-1 select-none">facebook.com/</span>
              <input
                type="text"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                className="w-full py-3 bg-transparent text-xs font-semibold outline-none border-none pl-0 focus:ring-0"
              />
            </div>
          </div>
        </div>

        {/* Action button trigger save */}
        <div className="flex items-center justify-end pt-2">
          <button
            type="button"
            onClick={handleSaveSettings}
            className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-slate-100 cursor-pointer select-none"
          >
            Salvar Configurações Públicas
          </button>
        </div>

      </div>

    </div>
  );
}
