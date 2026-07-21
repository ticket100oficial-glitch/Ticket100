'use client';

import { useAuth } from './useAuth';

export function useSession() {
  const { session, isLoading, isAuthenticated } = useAuth();
  
  return {
    session,
    user: session?.user || null,
    isLoading,
    isAuthenticated,
  };
}

export default useSession;
