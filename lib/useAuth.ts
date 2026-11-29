// lib/useAuth.ts
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  isActive: boolean;
}

export function useAuth(requireAdmin = false) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      try {
        const userStr = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (!token || !userStr) {
          router.push('/auth');
          return;
        }

        const userData: User = JSON.parse(userStr);

        if (requireAdmin && userData.role !== 'admin') {
          router.push('/');
          return;
        }

        setUser(userData);
      } catch (error) {
        console.error('Auth error:', error);
        router.push('/auth');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [requireAdmin, router]);

  const signOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    router.push('/auth');
  };

  return { user, loading, signOut };
}