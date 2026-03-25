import { authApi } from "../features/services";

export const login = async () => {
  try {
    const response = await authApi.fakeLogin();
    console.log("Login successful:", response);
  } catch (error) {
    console.error("Login failed:", error);
  }
};
