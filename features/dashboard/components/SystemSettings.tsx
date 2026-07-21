'use client';

import React, { useState } from 'react';
import { 
  Sun, 
  Moon, 
  Languages, 
  Bell, 
  Shield, 
  Trash2, 
  Check, 
  AlertTriangle,
  ChevronDown,
  Globe,
  Lock,
  Mail,
  Smartphone,
  Eye,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SystemSettings() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState('pt-BR');
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  
  // Notification States
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSMS, setNotifSMS] = useState(false);
  const [notifWhatsApp, setNotifWhatsApp] = useState(true);
  const [notifOffers, setNotifOffers] = useState(false);

  // Privacy States
  const [shareData, setShareData] = useState(true);
  const [visibleProfile, setVisibleProfile] = useState(false);

  // Action Save status toast
  const [isToastOpen, setIsToastOpen] = useState(false);

  const handleSaveSettings = () => {
    setIsToastOpen(true);
    setTimeout(() => setIsToastOpen(false), 3500);
  };

  const handleDeleteAccount = () => {
    const confirmation = confirm('ATENÇÃO: Você tem certeza de que deseja excluir sua conta do Ticket100?\nEsta ação é irreversível e causará a perda permanente de todos os seus ingressos ativos e históricos.');
    if (confirmation) {
      alert('Simulação de Exclusão: Sua conta foi programada para remoção. Em um ambiente real, esta ação realizaria chamadas de API com exclusão lógica de registros.');
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      
      {/* Save action feedback toast */}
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
              <p className="text-xs font-black uppercase tracking-wider">Configurações Salvas</p>
              <p className="text-[11px] font-semibold text-slate-300 leading-normal mt-0.5">Suas preferências de tema, notificações e privacidade foram atualizadas!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Title & Context */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Configurações</h1>
        <p className="text-sm font-semibold text-slate-500">
          Personalize as preferências globais da sua conta, configure canais de notificações e controle a privacidade dos seus dados.
        </p>
      </div>

      <div className="space-y-6">
        
        {/* Theme Settings block */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-5">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-950 uppercase text-sm flex items-center gap-2">
              <Sun className="w-4 h-4 text-slate-400" />
              <span>Aparência & Tema</span>
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Escolha entre o modo claro convencional ou o modo escuro para descanso ocular.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-md pt-1">
            {/* Light Option button */}
            <button
              type="button"
              onClick={() => {
                setTheme('light');
                alert('O painel do Ticket100 está configurado com nosso tema Claro de alta legibilidade por padrão nesta sprint!');
              }}
              className={`flex items-center justify-between p-4 rounded-xl border text-left cursor-pointer transition-all ${
                theme === 'light' 
                  ? 'border-slate-900 bg-slate-50/50 shadow-sm' 
                  : 'border-slate-200 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sun className="w-4 h-4 text-amber-500" />
                <div className="text-xs">
                  <p className="font-bold text-slate-800">Modo Claro</p>
                  <p className="text-[10px] text-slate-400 font-semibold leading-none mt-0.5">Luminoso & Limpo</p>
                </div>
              </div>
              {theme === 'light' && <div className="w-4 h-4 rounded-full bg-slate-900 flex items-center justify-center text-white text-[10px]"><Check className="w-2.5 h-2.5" /></div>}
            </button>

            {/* Dark Option button */}
            <button
              type="button"
              onClick={() => {
                setTheme('dark');
                alert('Aviso de Simulação: O design do tema escuro está totalmente mapeado e será ativado em uma futura versão!');
              }}
              className={`flex items-center justify-between p-4 rounded-xl border text-left cursor-pointer transition-all ${
                theme === 'dark' 
                  ? 'border-slate-900 bg-slate-50/50 shadow-sm' 
                  : 'border-slate-200 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Moon className="w-4 h-4 text-indigo-500" />
                <div className="text-xs">
                  <p className="font-bold text-slate-800">Modo Escuro</p>
                  <p className="text-[10px] text-slate-400 font-semibold leading-none mt-0.5">Econômico & Confortável</p>
                </div>
              </div>
              {theme === 'dark' && <div className="w-4 h-4 rounded-full bg-slate-900 flex items-center justify-center text-white text-[10px]"><Check className="w-2.5 h-2.5" /></div>}
            </button>
          </div>
        </div>

        {/* Language Settings block */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-5">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-950 uppercase text-sm flex items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400" />
              <span>Idioma Principal</span>
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Altere o idioma padrão do painel e das comunicações de ingressos.
            </p>
          </div>

          <div className="relative max-w-xs pt-1">
            <button
              type="button"
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-pointer hover:bg-slate-100/50 transition-colors"
            >
              <span>{language === 'pt-BR' ? 'Português (Brasil)' : 'English (US)'}</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            <AnimatePresence>
              {isLanguageDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 mt-2 w-full bg-white border border-slate-150 rounded-xl shadow-lg overflow-hidden z-20 text-left"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('pt-BR');
                      setIsLanguageDropdownOpen(false);
                    }}
                    className="w-full px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 text-left cursor-pointer flex items-center justify-between"
                  >
                    <span>Português (Brasil)</span>
                    {language === 'pt-BR' && <Check className="w-3.5 h-3.5 text-blue-600" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('en-US');
                      setIsLanguageDropdownOpen(false);
                      alert('Simulação de Internacionalização: O painel traduzido estará disponível em breve!');
                    }}
                    className="w-full px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 text-left cursor-pointer flex items-center justify-between"
                  >
                    <span>English (US)</span>
                    {language === 'en-US' && <Check className="w-3.5 h-3.5 text-blue-600" />}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Notification Preferences block */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-950 uppercase text-sm flex items-center gap-2">
              <Bell className="w-4 h-4 text-slate-400" />
              <span>Canais de Notificação</span>
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Selecione quais canais você deseja utilizar para receber alertas sobre seus ingressos e eventos.
            </p>
          </div>

          <div className="space-y-4 max-w-xl">
            
            {/* Email notifications */}
            <label className="flex items-start gap-3.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={notifEmail}
                onChange={(e) => setNotifEmail(e.target.checked)}
                className="mt-0.5 rounded border-slate-200 text-[#1A73E8] focus:ring-[#1A73E8]/20 w-4 h-4 cursor-pointer"
              />
              <div>
                <p className="text-xs font-extrabold text-slate-800 uppercase leading-none">Receber por E-mail</p>
                <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-1">
                  Enviaremos recibos de compras, bilhetes e alterações de datas de eventos para seu e-mail cadastrado.
                </p>
              </div>
            </label>

            {/* WhatsApp notifications */}
            <label className="flex items-start gap-3.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={notifWhatsApp}
                onChange={(e) => setNotifWhatsApp(e.target.checked)}
                className="mt-0.5 rounded border-slate-200 text-[#1A73E8] focus:ring-[#1A73E8]/20 w-4 h-4 cursor-pointer"
              />
              <div>
                <p className="text-xs font-extrabold text-slate-800 uppercase leading-none">Receber por WhatsApp</p>
                <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-1">
                  Alertas em tempo real direto no seu número de celular com o arquivo de entrada do ingresso (QR Code).
                </p>
              </div>
            </label>

            {/* SMS notifications */}
            <label className="flex items-start gap-3.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={notifSMS}
                onChange={(e) => setNotifSMS(e.target.checked)}
                className="mt-0.5 rounded border-slate-200 text-[#1A73E8] focus:ring-[#1A73E8]/20 w-4 h-4 cursor-pointer"
              />
              <div>
                <p className="text-xs font-extrabold text-slate-800 uppercase leading-none">Receber SMS</p>
                <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-1">
                  Mensagens curtas de texto com códigos de validação de login e lembretes rápidos de horários.
                </p>
              </div>
            </label>

            {/* Offers notifications */}
            <label className="flex items-start gap-3.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={notifOffers}
                onChange={(e) => setNotifOffers(e.target.checked)}
                className="mt-0.5 rounded border-slate-200 text-[#1A73E8] focus:ring-[#1A73E8]/20 w-4 h-4 cursor-pointer"
              />
              <div>
                <p className="text-xs font-extrabold text-slate-800 uppercase leading-none">Ofertas e Recomendados</p>
                <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-1">
                  Fique sabendo de cupons de descontos exclusivos e abertura de pré-venda de novos shows na sua cidade.
                </p>
              </div>
            </label>

          </div>
        </div>

        {/* Privacy block */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-950 uppercase text-sm flex items-center gap-2">
              <Shield className="w-4 h-4 text-slate-400" />
              <span>Privacidade & LGPD</span>
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Gerencie seus consentimentos e o modo de compartilhamento de dados no Ticket100.
            </p>
          </div>

          <div className="space-y-4 max-w-xl">
            {/* Share data check */}
            <label className="flex items-start gap-3.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={shareData}
                onChange={(e) => setShareData(e.target.checked)}
                className="mt-0.5 rounded border-slate-200 text-[#1A73E8] focus:ring-[#1A73E8]/20 w-4 h-4 cursor-pointer"
              />
              <div>
                <p className="text-xs font-extrabold text-slate-800 uppercase leading-none">Compartilhamento de Métricas com Organizadores</p>
                <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-1">
                  Permite que os organizadores dos shows que você participa vejam dados de faixa etária e localidade para melhorar as próximas edições (seus dados nominais continuam ocultos).
                </p>
              </div>
            </label>

            {/* Public profile visibility check */}
            <label className="flex items-start gap-3.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={visibleProfile}
                onChange={(e) => setVisibleProfile(e.target.checked)}
                className="mt-0.5 rounded border-slate-200 text-[#1A73E8] focus:ring-[#1A73E8]/20 w-4 h-4 cursor-pointer"
              />
              <div>
                <p className="text-xs font-extrabold text-slate-800 uppercase leading-none">Perfil Visível para Outros Participantes</p>
                <p className="text-[10px] text-slate-400 font-semibold leading-normal mt-1">
                  Permitir que outros compradores do mesmo evento vejam seu nome na lista de presença pública para incentivar networking e interações sociais.
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Delete Account block (Danger zone) */}
        <div className="bg-rose-50/50 border border-rose-100 rounded-3xl p-6 md:p-8 space-y-5">
          <div className="space-y-1">
            <h3 className="font-extrabold text-rose-800 uppercase text-sm flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-rose-500" />
              <span>Zona de Perigo</span>
            </h3>
            <p className="text-xs font-semibold text-rose-700/80">
              Ações irreversíveis relacionadas à sua identificação e histórico de transações.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-white border border-rose-100 rounded-2xl">
            <div className="space-y-0.5">
              <p className="text-xs font-extrabold text-slate-900 uppercase">Excluir permanentemente minha conta</p>
              <p className="text-[10px] text-slate-400 font-semibold leading-normal max-w-md">
                Deleta todos os seus registros de cadastro e faturamento do banco de dados do Ticket100. Você perderá acesso definitivo aos seus ingressos comprados.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDeleteAccount}
              className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-extrabold transition-all cursor-pointer shrink-0"
            >
              Excluir Conta
            </button>
          </div>
        </div>

        {/* Footer Save Changes triggers */}
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={handleSaveSettings}
            className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-slate-100 cursor-pointer select-none"
          >
            Salvar Preferências
          </button>
        </div>

      </div>

    </div>
  );
}
