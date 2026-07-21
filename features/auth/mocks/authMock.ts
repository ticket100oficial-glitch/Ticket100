import { User, AuthSession } from '../types';

type AuthListener = (event: string, session: AuthSession | null) => void;

class SupabaseAuthMock {
  private listeners: Set<AuthListener> = new Set();
  private initialized = false;

  constructor() {
    if (typeof window !== 'undefined') {
      // Seed a default user for testing convenience
      const users = this.getStoredUsers();
      if (users.length === 0) {
        users.push({
          id: 'mock-user-1',
          email: 'user@ticket100.com.br',
          fullName: 'João Silva',
          phone: '(11) 99999-9999',
          cpf: '123.456.789-00',
          createdAt: new Date().toISOString(),
          password: 'password123' // stored securely for local mock validation only
        } as any);
        localStorage.setItem('ticket100_mock_users', JSON.stringify(users));
      }
    }
  }

  private getStoredUsers(): any[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem('ticket100_mock_users');
    return stored ? JSON.parse(stored) : [];
  }

  private getActiveSession(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem('ticket100_mock_session');
    return stored ? JSON.parse(stored) : null;
  }

  private setActiveSession(session: AuthSession | null) {
    if (typeof window === 'undefined') return;
    if (session) {
      localStorage.setItem('ticket100_mock_session', JSON.stringify(session));
    } else {
      localStorage.removeItem('ticket100_mock_session');
    }
  }

  public async signUp(params: {
    email: string;
    password?: string;
    options?: {
      data?: {
        fullName?: string;
        phone?: string;
        cpf?: string;
      };
    };
  }) {
    // Artificial delay for high fidelity
    await new Promise((resolve) => setTimeout(resolve, 800));

    const users = this.getStoredUsers();
    if (users.some((u) => u.email.toLowerCase() === params.email.toLowerCase())) {
      return {
        data: { user: null, session: null },
        error: { message: 'Este e-mail já está cadastrado no Ticket100.' },
      };
    }

    const newUser = {
      id: `mock-user-${Math.random().toString(36).substring(2, 9)}`,
      email: params.email,
      fullName: params.options?.data?.fullName || 'Usuário Ticket100',
      phone: params.options?.data?.phone || '',
      cpf: params.options?.data?.cpf || '',
      createdAt: new Date().toISOString(),
      password: params.password,
    };

    users.push(newUser);
    localStorage.setItem('ticket100_mock_users', JSON.stringify(users));

    const publicUser: User = {
      id: newUser.id,
      email: newUser.email,
      fullName: newUser.fullName,
      phone: newUser.phone,
      cpf: newUser.cpf,
      createdAt: newUser.createdAt,
    };

    const session: AuthSession = {
      user: publicUser,
      accessToken: `mock-jwt-token-${newUser.id}-${Date.now()}`,
      expiresAt: Math.floor(Date.now() / 1000) + 3600,
    };

    this.setActiveSession(session);
    this.notify('SIGNED_IN', session);

    return {
      data: { user: publicUser, session },
      error: null,
    };
  }

  public async signInWithPassword(params: { email: string; password?: string }) {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const users = this.getStoredUsers();
    const foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === params.email.toLowerCase() &&
        u.password === params.password
    );

    if (!foundUser) {
      return {
        data: { user: null, session: null },
        error: { message: 'E-mail ou senha incorretos. Tente novamente ou use user@ticket100.com.br / password123' },
      };
    }

    const publicUser: User = {
      id: foundUser.id,
      email: foundUser.email,
      fullName: foundUser.fullName,
      phone: foundUser.phone,
      cpf: foundUser.cpf,
      createdAt: foundUser.createdAt,
    };

    const session: AuthSession = {
      user: publicUser,
      accessToken: `mock-jwt-token-${foundUser.id}-${Date.now()}`,
      expiresAt: Math.floor(Date.now() / 1000) + 3600,
    };

    this.setActiveSession(session);
    this.notify('SIGNED_IN', session);

    return {
      data: { user: publicUser, session },
      error: null,
    };
  }

  public async signOut() {
    await new Promise((resolve) => setTimeout(resolve, 400));
    this.setActiveSession(null);
    this.notify('SIGNED_OUT', null);
    return { error: null };
  }

  public async resetPasswordForEmail(email: string, options?: { redirectTo?: string }) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const users = this.getStoredUsers();
    const foundUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      return {
        data: {},
        error: { message: 'E-mail não encontrado em nossa base de dados.' },
      };
    }

    // Store a temporary reset request
    localStorage.setItem('ticket100_mock_reset_email', email);
    return { data: {}, error: null };
  }

  public async updateUser(params: { password?: string }) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const resetEmail = localStorage.getItem('ticket100_mock_reset_email');
    const session = this.getActiveSession();
    
    const emailToUpdate = resetEmail || session?.user?.email;
    if (!emailToUpdate) {
      return {
        data: { user: null },
        error: { message: 'Nenhuma sessão ativa ou e-mail de redefinição identificado.' },
      };
    }

    const users = this.getStoredUsers();
    const userIndex = users.findIndex((u) => u.email.toLowerCase() === emailToUpdate.toLowerCase());

    if (userIndex === -1) {
      return {
        data: { user: null },
        error: { message: 'Usuário não encontrado.' },
      };
    }

    if (params.password) {
      users[userIndex].password = params.password;
      localStorage.setItem('ticket100_mock_users', JSON.stringify(users));
    }

    localStorage.removeItem('ticket100_mock_reset_email');

    const updatedUser: User = {
      id: users[userIndex].id,
      email: users[userIndex].email,
      fullName: users[userIndex].fullName,
      phone: users[userIndex].phone,
      cpf: users[userIndex].cpf,
      createdAt: users[userIndex].createdAt,
    };

    return {
      data: { user: updatedUser },
      error: null,
    };
  }

  public async signInWithOAuth(params: { provider: string; options?: { redirectTo?: string } }) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Simulate google login
    const randomId = Math.random().toString(36).substring(2, 9);
    const googleUser: User = {
      id: `google-user-${randomId}`,
      email: `google.${randomId}@gmail.com`,
      fullName: 'Visitante Google',
      phone: '',
      cpf: '',
      createdAt: new Date().toISOString(),
    };

    const session: AuthSession = {
      user: googleUser,
      accessToken: `mock-google-token-${randomId}`,
      expiresAt: Math.floor(Date.now() / 1000) + 3600,
    };

    this.setActiveSession(session);
    this.notify('SIGNED_IN', session);

    return {
      data: { provider: params.provider, url: params.options?.redirectTo || '/' },
      error: null,
    };
  }

  public async getSession() {
    return {
      data: { session: this.getActiveSession() },
      error: null,
    };
  }

  public onAuthStateChange(callback: AuthListener) {
    this.listeners.add(callback);
    
    // Initial call to align current session
    const session = this.getActiveSession();
    setTimeout(() => callback('INITIAL_SESSION', session), 10);

    return {
      data: {
        subscription: {
          unsubscribe: () => {
            this.listeners.delete(callback);
          },
        },
      },
    };
  }

  private notify(event: string, session: AuthSession | null) {
    this.listeners.forEach((callback) => {
      try {
        callback(event, session);
      } catch (e) {
        console.error('Error notifying auth listener:', e);
      }
    });
  }
}

export const supabaseAuthMock = new SupabaseAuthMock();
