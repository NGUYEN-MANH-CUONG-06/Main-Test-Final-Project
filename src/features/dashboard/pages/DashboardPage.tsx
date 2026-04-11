import {
  Users,
  ShieldCheck,
  Activity,
  TriangleAlert,
  Loader2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../shared/components/ui/card";
import { useEmployees } from "../../employees/hooks/useEmployees";
import { useAuthStore } from "../../auth/store";

export default function DashboardPage() {
  const { data = [], isLoading, isError } = useEmployees();
  const user = useAuthStore((s) => s.user);

  const stats = [
    {
      title: "Total Employees",
      value: isLoading ? "..." : data.length,
      description: "Current employees in the system",
      icon: Users,
    },
    {
      title: "Signed-in User",
      value: user?.name ?? "Admin",
      description: user?.role ?? "Administrator",
      icon: ShieldCheck,
    },
    {
      title: "System Status",
      value: isError ? "Issue" : "Active",
      description: isError ? "API connection problem" : "Running normally",
      icon: Activity,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Welcome back, {user?.name ?? "Admin"}.
        </p>
      </div>

      {isLoading && (
        <Card className="rounded-2xl border-slate-200 shadow-sm">
          <CardContent className="flex items-center gap-3 py-6 text-slate-600">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm font-medium">
              Loading dashboard statistics...
            </span>
          </CardContent>
        </Card>
      )}

      {isError && (
        <Card className="rounded-2xl border-red-200 shadow-sm">
          <CardContent className="flex items-center gap-3 py-6 text-red-600">
            <TriangleAlert className="h-5 w-5" />
            <div>
              <p className="font-semibold">Dashboard data failed to load</p>
              <p className="text-sm">
                Employee statistics may be temporarily unavailable.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Card
              key={item.title}
              className="rounded-2xl border-slate-200 shadow-sm"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <div>
                  <CardTitle className="text-base text-slate-900">
                    {item.title}
                  </CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </div>

                <div className="rounded-xl bg-slate-100 p-3">
                  <Icon className="h-5 w-5 text-slate-700" />
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-2xl font-bold text-slate-900">
                  {item.value}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
