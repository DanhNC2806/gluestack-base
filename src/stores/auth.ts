import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = {
  email: string;
};

type AuthState = {
  token: string | null;
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
};

export const useAuth = create<AuthState>()(
  persist<AuthState>(
    (set) => ({
      token: null,
      user: null,
      loading: false,
      isAuthenticated: false,
      signIn: async (email: string, password: string) => {
        set({ loading: true });
        try {
          const res = await fetch('https://reqres.in/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json',"x-api-key": "dev_pub_148e6ee9702cb86cb99c072d0e7d6285" },
            body: JSON.stringify({ email, password }),
          });
          if (!res.ok) {
            const err = await res.json();
            throw new Error(err?.error || 'Đăng nhập thất bại');
          }
          const data = await res.json();
          set({ token: data?.token ?? 'token', user: { email }, isAuthenticated: true });
        } finally {
          set({ loading: false });
        }
      },
      signOut: () => set({ token: null, user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
