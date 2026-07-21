import React from 'react';
import AuthLayout from '../../features/auth/components/AuthLayout';
import RegisterForm from '../../features/auth/components/RegisterForm';

export const metadata = {
  title: 'Criar Conta - Ticket100',
  description: 'Cadastre-se para comprar ingressos ou criar seus próprios eventos.',
};

export default function RegisterPage() {
  return (
    <AuthLayout title="Criar sua Conta" subtitle="Crie uma conta única para aproveitar todos os recursos do Ticket100.">
      <RegisterForm />
    </AuthLayout>
  );
}
