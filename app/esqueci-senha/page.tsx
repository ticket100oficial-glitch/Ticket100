import React from 'react';
import AuthLayout from '../../features/auth/components/AuthLayout';
import ForgotPasswordForm from '../../features/auth/components/ForgotPasswordForm';

export const metadata = {
  title: 'Recuperar Senha - Ticket100',
  description: 'Esqueceu sua senha? Solicite o link de recuperação.',
};

export default function ForgotPasswordPage() {
  return (
    <AuthLayout title="Recuperar Senha" subtitle="Informe seu e-mail cadastrado e enviaremos um link de recuperação.">
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
