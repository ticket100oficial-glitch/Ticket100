export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  cpf?: string;
  createdAt: string;
}

export interface AuthSession {
  user: User | null;
  accessToken: string | null;
  expiresAt?: number;
}
