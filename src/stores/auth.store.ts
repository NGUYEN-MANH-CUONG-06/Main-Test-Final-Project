import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authApi } from "../features/services";

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  setAccessToken: (token: string) => void;
  setRefreshToken: (token: string) => void;
  clearAuth: () => void;
  fakeLogin: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      setAccessToken: (token: string) => set({ accessToken: token }),
      setRefreshToken: (token: string) => set({ refreshToken: token }),
      clearAuth: () => set({ accessToken: null, refreshToken: null }),
      fakeLogin: async () => {
        try {
          const response = await authApi.fakeLogin();
          set({ accessToken: response.accessToken });
        } catch (error) {
          console.error("Login failed:", error);
        }
      },
    }),
    {
      name: "auth-storage",
      getStorage: () => localStorage,
    },
  ),
);
