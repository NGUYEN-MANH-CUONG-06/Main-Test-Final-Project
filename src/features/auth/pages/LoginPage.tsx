import { Navigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import { useAuthStore } from "../store";

export default function LoginPage() {
  const token = useAuthStore((s) => s.token);

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return <LoginForm />;
}
