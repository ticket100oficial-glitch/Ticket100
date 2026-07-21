import React from 'react';
import AuthLayout from '../../features/auth/components/AuthLayout';
import ResetPasswordForm from '../../features/auth/components/ResetPasswordForm';

export const metadata = {
  title: 'Redefinir Senha - Ticket100',
  description: 'Crie uma nova senha de acesso segura.',
};

export default function ResetPasswordPage() {
  return (
    <AuthLayout title="Nova Senha" subtitle="Crie uma nova senha segura para o seu acesso ao Ticket100.">
      <ResetPasswordForm />
    </AuthLayout>
  );
}
