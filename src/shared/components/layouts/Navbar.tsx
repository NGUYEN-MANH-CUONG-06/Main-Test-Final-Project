import { useNavigate } from "react-router-dom";
import { LogOut, ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";
import { useAuthStore } from "../../../features/auth/store";

export default function Navbar() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Employee Management
        </h2>
        <p className="text-sm text-slate-500">
          Manage employee records and dashboard data
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <div className="hidden items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-900">
              {user?.name ?? "Admin"}
            </p>
            <p className="text-xs text-slate-500">
              {user?.role ?? "Administrator"}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="rounded-xl"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}
