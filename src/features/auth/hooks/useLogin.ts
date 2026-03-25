import { useAuthStore } from "../../../stores/auth.store";

export const useLogin = () => {
  const fakeLogin = useAuthStore((state) => state.fakeLogin);
  return { fakeLogin };
};
