import { api } from "../lib/axios";
import type { LoginResponse } from "./types";

export const authApi = {
  fakeLogin: async (): Promise<LoginResponse> => {
    const { data } = await api.get("/login/1");

    return {
      accessToken: data.accessToken,
      message: data.message,
      user: {
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role,
      },
    };
  },
};
