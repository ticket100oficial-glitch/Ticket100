'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  User, 
  Mail, 
  Phone as PhoneIcon, 
  CreditCard, 
  MapPin, 
  Lock, 
  Camera, 
  Check, 
  AlertCircle,
  HelpCircle,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../auth/hooks/useAuth';

// Validation Schema using Zod
const profileSchema = z.object({
  fullName: z.string().min(3, { message: 'Nome deve ter no mínimo 3 caracteres' }),
  email: z.string().email({ message: 'E-mail inválido' }),
  phone: z.string().min(14, { message: 'Telefone inválido (mínimo 10 dígitos)' }),
  cpf: z.string().min(14, { message: 'CPF inválido (mínimo 11 dígitos)' }),
  city: z.string().min(2, { message: 'Cidade deve ter no mínimo 2 caracteres' }),
  state: z.string().length(2, { message: 'Sigla de Estado inválida (ex: SP)' }),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
  confirmPassword: z.string().optional()
}).refine((data) => {
  if (data.newPassword && data.newPassword !== data.confirmPassword) {
    return false;
  }
  return true;
}, {
  message: "As novas senhas não coincidem",
  path: ["confirmPassword"]
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfileSettings() {
  const { user } = useAuth();
  const [avatarUrl, setAvatarUrl] = useState<string>('');
  const [isSuccessToastVisible, setIsSuccessToastVisible] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Pre-formatted default values
  const defaultValues: ProfileFormValues = {
    fullName: user?.fullName || 'Fábio F. Salles',
    email: user?.email || 'fabiolfsallles@gmail.com',
    phone: user?.phone || '(31) 99882-1249',
    cpf: user?.cpf || '123.456.789-00',
    city: 'Belo Horizonte',
    state: 'MG',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  const { 
    register, 
    handleSubmit, 
    setValue, 
    watch, 
    formState: { errors } 
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues
  });

  const watchPhone = watch('phone');
  const watchCpf = watch('cpf');

  // Simple auto-mask helper for Phone: (XX) XXXXX-XXXX
  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
      value = `(${value}`;
    }
    setValue('phone', value);
  };

  // Simple auto-mask helper for CPF: XXX.XXX.XXX-XX
  const handleCpfInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 9) {
      value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6, 9)}-${value.slice(9)}`;
    } else if (value.length > 6) {
      value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6)}`;
    } else if (value.length > 3) {
      value = `${value.slice(0, 3)}.${value.slice(3)}`;
    }
    setValue('cpf', value);
  };

  // Handle Photo mock upload
  const handleAvatarSelect = () => {
    const mockAvatars = [
      'https://picsum.photos/seed/user_avatar_1/200/200',
      'https://picsum.photos/seed/user_avatar_2/200/200',
      'https://picsum.photos/seed/user_avatar_3/200/200'
    ];
    // pick random
    const randomUrl = mockAvatars[Math.floor(Math.random() * mockAvatars.length)];
    setAvatarUrl(randomUrl);
    alert('Simulação de upload: Foto de perfil selecionada e atualizada com sucesso no cache temporário!');
  };

  const onSubmit = (data: ProfileFormValues) => {
    setIsSaving(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSaving(false);
      setIsSuccessToastVisible(true);
      // auto hide toast
      setTimeout(() => setIsSuccessToastVisible(false), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      
      {/* Toast Notification for success */}
      <AnimatePresence>
        {isSuccessToastVisible && (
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
              <p className="text-[11px] font-semibold text-slate-300 leading-normal mt-0.5">Suas alterações foram gravadas localmente no cache da interface.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page header title */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Dados de Perfil</h1>
        <p className="text-sm font-semibold text-slate-500">
          Mantenha suas informações pessoais e de localização completas e atualizadas para validação de bilhetes na portaria.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Core Profile Card structure */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-8">
          
          {/* Avatar Section */}
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-100">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-slate-900 text-white flex items-center justify-center text-3xl font-black uppercase overflow-hidden border-4 border-slate-50 shadow-md">
                {avatarUrl ? (
                  <Image src={avatarUrl} alt="Avatar" width={96} height={96} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <span>{watch('fullName') ? watch('fullName').slice(0, 2) : 'US'}</span>
                )}
              </div>
              <button
                type="button"
                onClick={handleAvatarSelect}
                className="absolute bottom-0 right-0 bg-[#1A73E8] hover:bg-blue-600 text-white p-2 rounded-full border-2 border-white shadow-md transition-colors cursor-pointer"
                title="Alterar imagem"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="text-center sm:text-left space-y-1">
              <h3 className="font-extrabold text-slate-950 uppercase text-sm">Foto de Perfil</h3>
              <p className="text-xs text-slate-400 font-semibold max-w-sm">
                Sua foto será exibida no painel. Formatos suportados: JPG, PNG ou WEBP. Tamanho máximo recomendado de 2MB.
              </p>
              <button
                type="button"
                onClick={handleAvatarSelect}
                className="text-xs text-[#1A73E8] font-bold hover:underline inline-block pt-1 cursor-pointer"
              >
                Alterar Foto de Perfil
              </button>
            </div>
          </div>

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full Name input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>Nome Completo</span>
              </label>
              <input
                type="text"
                {...register('fullName')}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs font-semibold focus:outline-none focus:bg-white transition-all text-slate-800 ${
                  errors.fullName ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-slate-400'
                }`}
                placeholder="Ex: João da Silva"
              />
              {errors.fullName && (
                <p className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.fullName.message}</span>
                </p>
              )}
            </div>

            {/* Email input (readonly mock for core security) */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>E-mail da Conta</span>
              </label>
              <input
                type="email"
                {...register('email')}
                disabled
                className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-400 cursor-not-allowed"
                title="O e-mail principal não pode ser alterado por questões de segurança de bilhetes."
              />
              <p className="text-[10px] font-semibold text-slate-400 leading-none">
                E-mail verificado e protegido pelo Ticket100.
              </p>
            </div>

            {/* Phone input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <PhoneIcon className="w-3.5 h-3.5 text-slate-400" />
                <span>Celular / WhatsApp</span>
              </label>
              <input
                type="text"
                placeholder="(31) 99999-9999"
                value={watchPhone}
                onChange={handlePhoneInput}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs font-semibold focus:outline-none focus:bg-white transition-all text-slate-800 ${
                  errors.phone ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-slate-400'
                }`}
              />
              {errors.phone && (
                <p className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.phone.message}</span>
                </p>
              )}
            </div>

            {/* CPF input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                <span>CPF (Obrigatório para bilheteria)</span>
              </label>
              <input
                type="text"
                placeholder="123.456.789-00"
                value={watchCpf}
                onChange={handleCpfInput}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs font-semibold focus:outline-none focus:bg-white transition-all text-slate-800 ${
                  errors.cpf ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-slate-400'
                }`}
              />
              {errors.cpf && (
                <p className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.cpf.message}</span>
                </p>
              )}
            </div>

            {/* City input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Cidade</span>
              </label>
              <input
                type="text"
                {...register('city')}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs font-semibold focus:outline-none focus:bg-white transition-all text-slate-800 ${
                  errors.city ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-slate-400'
                }`}
                placeholder="Ex: São Paulo"
              />
              {errors.city && (
                <p className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.city.message}</span>
                </p>
              )}
            </div>

            {/* State/UF input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Estado (UF)</span>
              </label>
              <input
                type="text"
                {...register('state')}
                maxLength={2}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs font-semibold focus:outline-none focus:bg-white transition-all text-slate-800 uppercase ${
                  errors.state ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-slate-400'
                }`}
                placeholder="Ex: MG"
              />
              {errors.state && (
                <p className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.state.message}</span>
                </p>
              )}
            </div>

          </div>

        </div>

        {/* Password block area */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-950 uppercase text-sm flex items-center gap-2">
              <Lock className="w-4 h-4 text-slate-400" />
              <span>Segurança & Alterar Senha</span>
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Caso queira alterar sua senha de acesso, preencha os campos abaixo. Se preferir manter a atual, deixe em branco.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            
            {/* Current Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Senha Atual</label>
              <input
                type="password"
                {...register('currentPassword')}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white focus:border-slate-400 transition-all text-slate-800"
                placeholder="••••••••"
              />
            </div>

            {/* New Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Nova Senha</label>
              <input
                type="password"
                {...register('newPassword')}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white focus:border-slate-400 transition-all text-slate-800"
                placeholder="Mínimo 6 dígitos"
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Confirmar Nova Senha</label>
              <input
                type="password"
                {...register('confirmPassword')}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs font-semibold focus:outline-none focus:bg-white transition-all text-slate-800 ${
                  errors.confirmPassword ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-slate-400'
                }`}
                placeholder="Repita a nova senha"
              />
              {errors.confirmPassword && (
                <p className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.confirmPassword.message}</span>
                </p>
              )}
            </div>

          </div>
        </div>

        {/* Action Button submit form */}
        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center justify-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-slate-100 cursor-pointer select-none"
          >
            {isSaving ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Salvando Perfil...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>Salvar Alterações</span>
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
}
