import { api } from "../../lib/axios";
import type { LoginResponse } from "./types";

type LoginApiRecord = {
  id: string;
  name: string;
  email: string;
  role: string;
  accessToken: string;
  message: string;
  password?: string;
};

export const authApi = {
  fakeLogin: async (): Promise<LoginResponse> => {
    const { data } = await api.get<LoginApiRecord>("/login/1");

    return {
      accessToken: data.accessToken,
      message: data.message,
      password: data.password,
      user: {
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role,
      },
    };
  },
};
