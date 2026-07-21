'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';

const schema = z.object({
  email: z.string().min(1, 'E-mail é obrigatório').email('Por favor, insira um e-mail válido'),
});

type FormValues = z.infer<typeof schema>;

export default function ForgotPasswordForm() {
  const { forgotPassword } = useAuth();
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      await forgotPassword(data.email);
      setSuccessMsg(
        'E-mail enviado! Verifique sua caixa de entrada para obter as instruções de redefinição de senha.'
      );
    } catch (err: any) {
      console.error('Password reset error:', err);
      setErrorMsg(err?.message || 'Ocorreu um erro ao processar sua solicitação.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Dynamic Success Box */}
      {successMsg ? (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3 text-emerald-800 text-xs font-semibold leading-relaxed text-left">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
          <span>{successMsg}</span>
        </div>
      ) : (
        <>
          {/* Dynamic Error Box */}
          {errorMsg && (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3 text-rose-700 text-xs font-semibold leading-relaxed text-left">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* Email Input */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                E-mail de cadastro
              </label>
              <input
                id="email"
                type="email"
                placeholder="exemplo@ticket100.com.br"
                {...register('email')}
                className={`w-full px-4 py-3 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
                  errors.email ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
                }`}
              />
              {errors.email && (
                <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Submit button */}
            <button
              id="btn-forgot-password-submit"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white font-black text-sm tracking-wide shadow hover:shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-75 disabled:pointer-events-none cursor-pointer uppercase select-none mt-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                  <span>Enviando...</span>
                </>
              ) : (
                <span>Enviar Link</span>
              )}
            </button>

          </form>
        </>
      )}

      {/* Back to Login Link */}
      <div className="text-center pt-2">
        <Link
          id="link-forgot-back-to-login"
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Voltar para o Login
        </Link>
      </div>

    </div>
  );
}
