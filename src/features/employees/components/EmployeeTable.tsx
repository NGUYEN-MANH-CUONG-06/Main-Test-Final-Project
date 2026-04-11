import { useDeleteEmployee } from "../hooks/useDeleteEmployee";
import type { Employee } from "../types";
import { Button } from "../../../shared/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../shared/components/ui/card";

type Props = {
  data: Employee[];
  onEdit: (employee: Employee) => void;
};

export default function EmployeeTable({ data, onEdit }: Props) {
  const deleteMutation = useDeleteEmployee();

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Bạn có chắc muốn xóa nhân viên này không?",
    );
    if (!confirmed) return;

    deleteMutation.mutate(id);
  };

  return (
    <Card className="rounded-2xl border-slate-200">
      <CardHeader>
        <CardTitle>Employees List</CardTitle>
      </CardHeader>

      <CardContent>
        {data.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
            <p className="font-semibold text-slate-800">No employees found</p>
            <p className="mt-1 text-sm text-slate-500">
              Create your first employee to display data here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-full bg-white">
              <thead className="bg-slate-50">
                <tr className="text-left">
                  <th className="px-4 py-3 text-sm font-medium text-slate-700">
                    Name
                  </th>
                  <th className="px-4 py-3 text-sm font-medium text-slate-700">
                    Age
                  </th>
                  <th className="px-4 py-3 text-sm font-medium text-slate-700">
                    Position
                  </th>
                  <th className="px-4 py-3 text-sm font-medium text-slate-700">
                    Department
                  </th>
                  <th className="px-4 py-3 text-sm font-medium text-slate-700">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {data.map((employee) => (
                  <tr key={employee.id} className="border-t border-slate-200">
                    <td className="px-4 py-3 text-sm text-slate-900">
                      {employee.name}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {employee.age}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {employee.position}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {employee.department}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => onEdit(employee)}
                        >
                          Edit
                        </Button>

                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          disabled={deleteMutation.isPending}
                          onClick={() => handleDelete(employee.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
