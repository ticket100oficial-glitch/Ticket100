'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';

const schema = z
  .object({
    password: z.string().min(8, 'A senha deve conter no mínimo 8 caracteres'),
    confirmPassword: z.string().min(1, 'A confirmação de senha é obrigatória'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas digitadas não coincidem',
    path: ['confirmPassword'],
  });

type FormValues = z.infer<typeof schema>;

export default function ResetPasswordForm() {
  const { resetPassword } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      await resetPassword(data.password);
      setSuccessMsg('Senha redefinida com sucesso! Você será redirecionado para o login em instantes.');
      setTimeout(() => {
        router.push('/login');
      }, 2500);
    } catch (err: any) {
      console.error('Password save error:', err);
      setErrorMsg(err?.message || 'Falha ao redefinir sua senha. Tente novamente.');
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
            
            {/* New Password Input */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="password" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Nova senha
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="No mínimo 8 caracteres"
                  {...register('password')}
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

            {/* Confirm New Password */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="confirmPassword" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Confirmar nova senha
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Repita a nova senha"
                  {...register('confirmPassword')}
                  className={`w-full pl-4 pr-11 py-3 border rounded-xl bg-[#FCFCFD] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#1A73E8] focus:border-[#1A73E8] text-sm font-semibold transition-all ${
                    errors.confirmPassword ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200/80 hover:border-slate-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
                >
                  {showConfirmPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-[11px] font-bold text-rose-500 mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              id="btn-reset-password-submit"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white font-black text-sm tracking-wide shadow hover:shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-75 disabled:pointer-events-none cursor-pointer uppercase select-none mt-4"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                  <span>Salvando...</span>
                </>
              ) : (
                <span>Salvar</span>
              )}
            </button>

          </form>
        </>
      )}

      {/* Back to Login Link */}
      <div className="text-center pt-2">
        <Link
          id="link-reset-back-to-login"
          href="/login"
          className="text-xs font-bold text-[#1A73E8] hover:text-blue-700 transition-colors"
        >
          Voltar para o Login
        </Link>
      </div>

    </div>
  );
}
