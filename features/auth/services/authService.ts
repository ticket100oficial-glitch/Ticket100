import { supabase } from './supabaseClient';

export const authService = {
  /**
   * Autenticar usuário com e-mail e senha
   */
  async login({ email, password }: { email: string; password?: string }) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      throw new Error(error.message);
    }
    
    return data;
  },

  /**
   * Registrar um novo usuário com metadados personalizados
   */
  async register({
    fullName,
    email,
    password,
    phone,
    cpf,
  }: {
    fullName: string;
    email: string;
    password?: string;
    phone?: string;
    cpf?: string;
  }) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          fullName,
          phone,
          cpf,
        },
        // We can define redirect URL for email verification if needed
        emailRedirectTo: typeof window !== 'undefined' ? `${window.location.origin}/login` : undefined,
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  /**
   * Encerra a sessão ativa do usuário
   */
  async logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  },

  /**
   * Envia link de redefinição de senha para o e-mail
   */
  async forgotPassword(email: string) {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/redefinir-senha` : undefined,
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  /**
   * Atualiza a senha do usuário logado ou em redefinição
   */
  async resetPassword(password: string) {
    const { data, error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  /**
   * Login Social com Google
   */
  async loginWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/` : undefined,
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },
};
export default authService;
