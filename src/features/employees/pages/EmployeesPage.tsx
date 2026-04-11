import { useMemo, useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import { useEmployees } from "../hooks/useEmployees";
import type { Employee } from "../types";
import { Card, CardContent } from "../../../shared/components/ui/card";
import { Loader2, TriangleAlert } from "lucide-react";

export default function EmployeesPage() {
  const { data = [], isLoading, isError } = useEmployees();
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const totalEmployees = useMemo(() => data.length, [data]);

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingEmployee(null);
  };

  if (isLoading) {
    return (
      <Card className="rounded-2xl border-slate-200">
        <CardContent className="flex items-center justify-center py-12">
          <div className="flex items-center gap-3 text-slate-600">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm font-medium">Loading employees...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="rounded-2xl border-red-200">
        <CardContent className="flex items-center gap-3 py-8 text-red-600">
          <TriangleAlert className="h-5 w-5" />
          <div>
            <p className="font-semibold">Failed to load employees</p>
            <p className="text-sm">Please try again later.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Employees
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Total employees: {totalEmployees}
        </p>
      </div>

      <EmployeeForm
        editingEmployee={editingEmployee}
        onCancelEdit={handleCancelEdit}
      />

      <EmployeeTable data={data} onEdit={handleEdit} />
    </div>
  );
}
