'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { User, Mail, Phone, CreditCard, CheckCircle2, AlertCircle } from 'lucide-react';
import { BuyerFormData } from '../types';

interface BuyerFormProps {
  onSubmit: (data: BuyerFormData) => void;
  initialValues?: BuyerFormData;
}

// Zod schema with Brazilian Portuguese localization errors
const buyerSchema = z.object({
  name: z.string()
    .min(3, { message: 'O nome completo deve ter pelo menos 3 caracteres' })
    .refine((val) => val.trim().split(' ').length >= 2, {
      message: 'Insira seu nome e sobrenome completo',
    }),
  email: z.string()
    .min(1, { message: 'E-mail é obrigatório' })
    .email({ message: 'Insira um endereço de e-mail válido' }),
  phone: z.string()
    .min(10, { message: 'O telefone deve conter o DDD e número válido' })
    .max(15, { message: 'Telefone inválido' }),
  cpf: z.string()
    .min(11, { message: 'O CPF é obrigatório e deve ter 11 dígitos' })
    .refine((val) => {
      const clean = val.replace(/\D/g, '');
      return clean.length === 11;
    }, { message: 'Insira um CPF válido com 11 dígitos' }),
});

export default function BuyerForm({ onSubmit, initialValues }: BuyerFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, touchedFields },
  } = useForm<BuyerFormData>({
    resolver: zodResolver(buyerSchema),
    defaultValues: initialValues || {
      name: '',
      email: '',
      phone: '',
      cpf: '',
    },
    mode: 'onChange',
  });

  const formValues = watch();

  // Helper to mask Phone: (XX) XXXXX-XXXX
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
      value = `(${value}`;
    }
    
    setValue('phone', value, { shouldValidate: true, shouldTouch: true });
  };

  // Helper to mask CPF: XXX.XXX.XXX-XX
  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length > 9) {
      value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6, 9)}-${value.slice(9)}`;
    } else if (value.length > 6) {
      value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6)}`;
    } else if (value.length > 3) {
      value = `${value.slice(0, 3)}.${value.slice(3)}`;
    }
    
    setValue('cpf', value, { shouldValidate: true, shouldTouch: true });
  };

  const getFieldStateClass = (fieldName: keyof BuyerFormData) => {
    const hasError = !!errors[fieldName];
    const isTouched = touchedFields[fieldName];
    const value = formValues[fieldName];

    if (hasError) {
      return 'border-rose-500 bg-rose-50/10 focus:ring-rose-500/20 focus:border-rose-500';
    }
    if (isTouched && value && !hasError) {
      return 'border-emerald-500 bg-emerald-50/5 focus:ring-emerald-500/20 focus:border-emerald-500';
    }
    return 'border-slate-200 bg-slate-50 focus:ring-emerald-500/20 focus:border-emerald-500';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
      <div className="flex items-center gap-2 pb-1">
        <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg">
          <User className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-base text-slate-900">Dados do Comprador</h3>
          <p className="text-xs text-slate-500 font-medium">Informe as informações de quem utilizará o ingresso.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Nome Completo
          </label>
          <div className="relative flex items-center">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Ex: João Silva de Souza"
              className={`block w-full pl-10 pr-10 py-3 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 transition-all duration-200 ${getFieldStateClass('name')}`}
              {...register('name')}
            />
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
              {errors.name ? (
                <AlertCircle className="w-4 h-4 text-rose-500" />
              ) : touchedFields.name && formValues.name ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              ) : null}
            </div>
          </div>
          {errors.name && (
            <p className="text-[11px] font-semibold text-rose-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Endereço de E-mail
          </label>
          <div className="relative flex items-center">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              placeholder="Ex: joao.silva@exemplo.com"
              className={`block w-full pl-10 pr-10 py-3 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 transition-all duration-200 ${getFieldStateClass('email')}`}
              {...register('email')}
            />
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
              {errors.email ? (
                <AlertCircle className="w-4 h-4 text-rose-500" />
              ) : touchedFields.email && formValues.email ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              ) : null}
            </div>
          </div>
          {errors.email && (
            <p className="text-[11px] font-semibold text-rose-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Phone */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Telefone
            </label>
            <div className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                placeholder="(31) 99999-9999"
                value={formValues.phone}
                onChange={handlePhoneChange}
                className={`block w-full pl-10 pr-10 py-3 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 transition-all duration-200 ${getFieldStateClass('phone')}`}
              />
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
                {errors.phone ? (
                  <AlertCircle className="w-4 h-4 text-rose-500" />
                ) : touchedFields.phone && formValues.phone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : null}
              </div>
            </div>
            {errors.phone && (
              <p className="text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* CPF */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              CPF
            </label>
            <div className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <CreditCard className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="123.456.789-00"
                value={formValues.cpf}
                onChange={handleCpfChange}
                className={`block w-full pl-10 pr-10 py-3 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 transition-all duration-200 ${getFieldStateClass('cpf')}`}
              />
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
                {errors.cpf ? (
                  <AlertCircle className="w-4 h-4 text-rose-500" />
                ) : touchedFields.cpf && formValues.cpf ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : null}
              </div>
            </div>
            {errors.cpf && (
              <p className="text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.cpf.message}
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
