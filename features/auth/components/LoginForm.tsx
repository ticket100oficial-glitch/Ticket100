'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SocialLogin from './SocialLogin';
import { AlertCircle, ArrowRight, Eye, EyeOff } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().min(1, 'E-mail é obrigatório').email('Por favor, insira um e-mail válido'),
  password: z.string().min(8, 'A senha deve conter no mínimo 8 caracteres'),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      await login({
        email: data.email,
        password: data.password,
      });
      // Redirect to home or dashboard after successful login
      router.push('/');
    } catch (err: any) {
      console.error('Login error:', err);
      setErrorMsg(err?.message || 'Falha ao efetuar login. Verifique suas credenciais.');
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
            className={`w-full px-4 py-3 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
              errors.email ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
            }`}
          />
          {errors.email && (
            <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password Input */}
        <div className="space-y-1.5 text-left">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Senha
            </label>
            <Link
              id="link-forgot-password"
              href="/esqueci-senha"
              className="text-xs font-bold text-[#1A73E8] hover:text-blue-700 transition-colors"
            >
              Esqueci minha senha
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Sua senha secreta"
              {...registerField('password')}
              className={`w-full pl-4 pr-11 py-3 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
                errors.password ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
            >
              {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.password.message}</p>
          )}
        </div>

        {/* Remember me checkbox */}
        <div className="flex items-center gap-2 text-left py-1 select-none">
          <input
            id="rememberMe"
            type="checkbox"
            {...registerField('rememberMe')}
            className="w-4.5 h-4.5 border-slate-300 rounded text-[#1A73E8] focus:ring-[#1A73E8] accent-[#1A73E8] cursor-pointer"
          />
          <label htmlFor="rememberMe" className="text-xs font-bold text-slate-600 cursor-pointer">
            Lembrar-me neste dispositivo
          </label>
        </div>

        {/* Submit button */}
        <button
          id="btn-login-submit"
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white font-black text-sm tracking-wide shadow hover:shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-75 disabled:pointer-events-none cursor-pointer uppercase select-none mt-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
              <span>Entrando...</span>
            </>
          ) : (
            <>
              <span>Entrar</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Alternative actions separator */}
      <div className="relative flex items-center justify-center py-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-100" />
        </div>
        <span className="relative px-3 bg-white text-[10px] font-bold uppercase tracking-widest text-slate-400 select-none">
          OU
        </span>
      </div>

      {/* Google Sign In Component */}
      <SocialLogin />

      {/* Footer Navigation Switch */}
      <p className="text-center text-xs font-semibold text-slate-500 pt-2">
        Novo no Ticket100?{' '}
        <Link
          id="link-go-to-register"
          href="/cadastro"
          className="font-bold text-[#1A73E8] hover:text-blue-700 transition-colors ml-1"
        >
          Criar Conta
        </Link>
      </p>
    </div>
  );
}
