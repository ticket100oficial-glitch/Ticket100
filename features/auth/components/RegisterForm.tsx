'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, ArrowRight, Eye, EyeOff } from 'lucide-react';

const registerSchema = z
  .object({
    fullName: z
      .string()
      .min(3, 'O nome deve conter pelo menos 3 caracteres')
      .regex(/^[a-zA-ZÀ-ÿ\s]+$/, 'O nome deve conter apenas letras'),
    email: z
      .string()
      .min(1, 'E-mail é obrigatório')
      .email('Por favor, insira um e-mail válido'),
    phone: z
      .string()
      .min(14, 'Telefone inválido. Formato: (XX) XXXXX-XXXX')
      .max(15, 'Telefone inválido'),
    cpf: z
      .string()
      .min(14, 'CPF inválido. Formato: XXX.XXX.XXX-XX')
      .max(14, 'CPF inválido'),
    password: z
      .string()
      .min(8, 'A senha deve conter no mínimo 8 caracteres'),
    confirmPassword: z
      .string()
      .min(1, 'Confirmação de senha é obrigatória'),
    termsAccepted: z
      .boolean()
      .refine((val) => val === true, 'Você precisa aceitar os Termos de Uso'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas digitadas não coincidem',
    path: ['confirmPassword'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const { register: registerUser } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      cpf: '',
      password: '',
      confirmPassword: '',
      termsAccepted: false,
    },
  });

  // Phone input auto-masker: (XX) XXXXX-XXXX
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
    
    setValue('phone', value, { shouldValidate: true });
  };

  // CPF input auto-masker: XXX.XXX.XXX-XX
  const handleCPFInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 9) {
      value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6, 9)}-${value.slice(9)}`;
    } else if (value.length > 6) {
      value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6)}`;
    } else if (value.length > 3) {
      value = `${value.slice(0, 3)}.${value.slice(3)}`;
    }
    
    setValue('cpf', value, { shouldValidate: true });
  };

  const onSubmit = async (data: RegisterFormValues) => {
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      await registerUser({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        cpf: data.cpf,
        password: data.password,
      });
      // Redirect to home or confirm page
      router.push('/');
    } catch (err: any) {
      console.error('Registration error:', err);
      setErrorMsg(err?.message || 'Falha ao registrar conta. Tente novamente mais tarde.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Dynamic Error Box */}
      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3 text-rose-700 text-xs font-semibold leading-relaxed">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-500" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* Full Name Input */}
        <div className="space-y-1.5 text-left">
          <label htmlFor="fullName" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
            Nome Completo
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Ex: João da Silva"
            {...registerField('fullName')}
            className={`w-full px-4 py-2.5 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
              errors.fullName ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
            }`}
          />
          {errors.fullName && (
            <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email Input */}
        <div className="space-y-1.5 text-left">
          <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            placeholder="exemplo@ticket100.com.br"
            {...registerField('email')}
            className={`w-full px-4 py-2.5 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
              errors.email ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
            }`}
          />
          {errors.email && (
            <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Phone & CPF row layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Phone Input */}
          <div className="space-y-1.5 text-left">
            <label htmlFor="phone" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Telefone
            </label>
            <input
              id="phone"
              type="text"
              placeholder="(11) 99999-9999"
              {...registerField('phone')}
              onChange={handlePhoneInput}
              className={`w-full px-4 py-2.5 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
                errors.phone ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
              }`}
            />
            {errors.phone && (
              <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.phone.message}</p>
            )}
          </div>

          {/* CPF Input */}
          <div className="space-y-1.5 text-left">
            <label htmlFor="cpf" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              CPF
            </label>
            <input
              id="cpf"
              type="text"
              placeholder="000.000.000-00"
              {...registerField('cpf')}
              onChange={handleCPFInput}
              className={`w-full px-4 py-2.5 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
                errors.cpf ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
              }`}
            />
            {errors.cpf && (
              <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.cpf.message}</p>
            )}
          </div>

        </div>

        {/* Password Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Password */}
          <div className="space-y-1.5 text-left">
            <label htmlFor="password" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Senha
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="No mínimo 8 caracteres"
                {...registerField('password')}
                className={`w-full pl-4 pr-10 py-2.5 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
                  errors.password ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5 text-left">
            <label htmlFor="confirmPassword" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Confirmar
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Repita a senha"
                {...registerField('confirmPassword')}
                className={`w-full pl-4 pr-10 py-2.5 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
                  errors.confirmPassword ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

        </div>

        {/* Terms of use acceptance */}
        <div className="space-y-1.5">
          <div className="flex items-start gap-2 text-left py-1 select-none">
            <input
              id="termsAccepted"
              type="checkbox"
              {...registerField('termsAccepted')}
              className="w-4.5 h-4.5 border-slate-300 rounded text-[#1A73E8] focus:ring-[#1A73E8] accent-[#1A73E8] mt-0.5 cursor-pointer"
            />
            <label htmlFor="termsAccepted" className="text-xs font-bold text-slate-600 cursor-pointer leading-tight">
              Eu aceito e concordo com os{' '}
              <a href="#" className="text-[#1A73E8] hover:underline">
                Termos de Uso
              </a>{' '}
              e as{' '}
              <a href="#" className="text-[#1A73E8] hover:underline">
                Políticas de Privacidade
              </a>{' '}
              do Ticket100.
            </label>
          </div>
          {errors.termsAccepted && (
            <p className="text-[11px] font-bold text-rose-500 mt-0.5 text-left">{errors.termsAccepted.message}</p>
          )}
        </div>

        {/* Submit button */}
        <button
          id="btn-register-submit"
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white font-black text-sm tracking-wide shadow hover:shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-75 disabled:pointer-events-none cursor-pointer uppercase select-none mt-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
              <span>Criando Conta...</span>
            </>
          ) : (
            <>
              <span>Criar Conta</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Footer Navigation Switch */}
      <p className="text-center text-xs font-semibold text-slate-500 pt-1">
        Já possui uma conta?{' '}
        <Link
          id="link-go-to-login"
          href="/login"
          className="font-bold text-[#1A73E8] hover:text-blue-700 transition-colors ml-1"
        >
          Entrar
        </Link>
      </p>
    </div>
  );
}
