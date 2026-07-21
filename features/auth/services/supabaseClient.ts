import { createClient } from '@supabase/supabase-js';
import { supabaseAuthMock } from '../mocks/authMock';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const isValidUrl = (url: string): boolean => {
  return url.startsWith('http://') || url.startsWith('https://');
};

export const isUsingMock = !supabaseUrl || !supabaseAnonKey || !isValidUrl(supabaseUrl);

// Highly generic and compatible client type definition
export interface SupabaseClientInterface {
  auth: {
    signUp: (params: any) => Promise<any>;
    signInWithPassword: (params: any) => Promise<any>;
    signOut: () => Promise<any>;
    resetPasswordForEmail: (email: string, options?: any) => Promise<any>;
    updateUser: (params: any) => Promise<any>;
    signInWithOAuth: (params: any) => Promise<any>;
    getSession: () => Promise<any>;
    onAuthStateChange: (callback: any) => { data: { subscription: { unsubscribe: () => void } } };
  };
}

let clientInstance: SupabaseClientInterface;

if (isUsingMock) {
  if (typeof window !== 'undefined') {
    console.warn(
      '⚠️ Ticket100: NEXT_PUBLIC_SUPABASE_URL ou NEXT_PUBLIC_SUPABASE_ANON_KEY não encontradas. Ativando Modo de Fallback Simulado de Autenticação para desenvolvimento.'
    );
  }
  
  clientInstance = {
    auth: {
      signUp: (params) => supabaseAuthMock.signUp(params),
      signInWithPassword: (params) => supabaseAuthMock.signInWithPassword(params),
      signOut: () => supabaseAuthMock.signOut(),
      resetPasswordForEmail: (email, options) => supabaseAuthMock.resetPasswordForEmail(email, options),
      updateUser: (params) => supabaseAuthMock.updateUser(params),
      signInWithOAuth: (params) => supabaseAuthMock.signInWithOAuth(params),
      getSession: () => supabaseAuthMock.getSession(),
      onAuthStateChange: (callback) => supabaseAuthMock.onAuthStateChange(callback),
    },
  } as SupabaseClientInterface;
} else {
  // Real Supabase client initialization
  const realClient = createClient(supabaseUrl, supabaseAnonKey);
  
  clientInstance = {
    auth: {
      signUp: async (params) => {
        const { data, error } = await realClient.auth.signUp({
          email: params.email,
          password: params.password,
          options: {
            data: params.options?.data,
            emailRedirectTo: params.options?.emailRedirectTo,
          },
        });
        return { data: { user: data.user, session: data.session }, error };
      },
      signInWithPassword: async (params) => {
        const { data, error } = await realClient.auth.signInWithPassword({
          email: params.email,
          password: params.password,
        });
        return { data: { user: data.user, session: data.session }, error };
      },
      signOut: async () => {
        const { error } = await realClient.auth.signOut();
        return { error };
      },
      resetPasswordForEmail: async (email, options) => {
        const { data, error } = await realClient.auth.resetPasswordForEmail(email, {
          redirectTo: options?.redirectTo,
        });
        return { data, error };
      },
      updateUser: async (params) => {
        const { data, error } = await realClient.auth.updateUser({
          password: params.password,
        });
        return { data: { user: data.user }, error };
      },
      signInWithOAuth: async (params) => {
        const { data, error } = await realClient.auth.signInWithOAuth({
          provider: params.provider,
          options: {
            redirectTo: params.options?.redirectTo,
          },
        });
        return { data, error };
      },
      getSession: async () => {
        const { data, error } = await realClient.auth.getSession();
        return { data: { session: data.session }, error };
      },
      onAuthStateChange: (callback) => {
        const { data } = realClient.auth.onAuthStateChange((event, session) => {
          // Adapt session format if needed
          const adaptedSession = session ? {
            user: {
              id: session.user.id,
              email: session.user.email || '',
              fullName: session.user.user_metadata?.fullName || session.user.user_metadata?.name || 'Usuário Ticket100',
              phone: session.user.user_metadata?.phone || '',
              cpf: session.user.user_metadata?.cpf || '',
              createdAt: session.user.created_at,
            },
            accessToken: session.access_token,
            expiresAt: session.expires_at,
          } : null;
          callback(event, adaptedSession);
        });
        return { data: { subscription: data.subscription } };
      },
    },
  };
}

export const supabase = clientInstance;
