import { useMutation } from "@tanstack/react-query";
import type { LoginFormValues } from "../schema";
import { authApi } from "../services";
import { useAuthStore } from "../store";

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: async (values: LoginFormValues) => {
      const data = await authApi.fakeLogin();

      const inputEmail = values.email.trim().toLowerCase();
      const apiEmail = data.user.email.trim().toLowerCase();
      const demoPassword = data.password ?? "123456";

      if (inputEmail !== apiEmail || values.password !== demoPassword) {
        throw new Error("Email hoặc mật khẩu không đúng");
      }

      return data;
    },
    onSuccess: (data) => {
      setAuth(data.accessToken, data.user);
    },
  });
};
