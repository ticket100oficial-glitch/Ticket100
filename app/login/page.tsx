import React from 'react';
import AuthLayout from '../../features/auth/components/AuthLayout';
import LoginForm from '../../features/auth/components/LoginForm';

export const metadata = {
  title: 'Entrar - Ticket100',
  description: 'Acesse sua conta para comprar ou gerenciar seus ingressos e eventos.',
};

export default function LoginPage() {
  return (
    <AuthLayout title="Bem-vindo de volta" subtitle="Entre com suas credenciais do Ticket100 para continuar.">
      <LoginForm />
    </AuthLayout>
  );
}
