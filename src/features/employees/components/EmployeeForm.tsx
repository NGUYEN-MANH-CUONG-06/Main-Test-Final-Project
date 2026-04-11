import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { useCreateEmployee } from "../hooks/useCreateEmployee";
import { useUpdateEmployee } from "../hooks/useUpdateEmployee";
import {
  employeeSchema,
  type EmployeeFormInput,
  type EmployeeFormValues,
} from "../schema";
import type { Employee } from "../types";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../shared/components/ui/card";
import { Label } from "../../../shared/components/ui/label";
import { Input } from "../../../shared/components/ui/input";
import { Button } from "../../../shared/components/ui/button";

type Props = {
  editingEmployee: Employee | null;
  onCancelEdit: () => void;
};

export default function EmployeeForm({ editingEmployee, onCancelEdit }: Props) {
  const createMutation = useCreateEmployee();
  const updateMutation = useUpdateEmployee();

  const isEditMode = Boolean(editingEmployee);
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeFormInput>({
    resolver: zodResolver(employeeSchema),
  });

  useEffect(() => {
    if (editingEmployee) {
      reset({
        name: editingEmployee.name,
        age: String(editingEmployee.age),
        position: editingEmployee.position,
        department: editingEmployee.department,
      });
    } else {
      reset({
        name: "",
        age: "",
        position: "",
        department: "",
      });
    }
  }, [editingEmployee, reset]);

  const onSubmit = (data: EmployeeFormInput) => {
    const parsedData: EmployeeFormValues = employeeSchema.parse(data);

    if (editingEmployee) {
      updateMutation.mutate(
        { id: editingEmployee.id, data: parsedData },
        { onSuccess: onCancelEdit },
      );
      return;
    }

    createMutation.mutate(parsedData, {
      onSuccess: () =>
        reset({ name: "", age: "", position: "", department: "" }),
    });
  };

  return (
    <Card className="rounded-2xl border-slate-200">
      <CardHeader>
        <CardTitle>
          {isEditMode ? "Update Employee" : "Create Employee"}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-4 md:grid-cols-2"
        >
          {/* Name */}
          <div>
            <Label>Name</Label>
            <Input {...register("name")} />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Age */}
          <div>
            <Label>Age</Label>
            <Input type="number" {...register("age")} />
            {errors.age && (
              <p className="text-sm text-red-500">
                {String(errors.age.message)}
              </p>
            )}
          </div>

          {/* Position */}
          <div>
            <Label>Position</Label>
            <Input {...register("position")} />
            {errors.position && (
              <p className="text-sm text-red-500">{errors.position.message}</p>
            )}
          </div>

          {/* Department */}
          <div>
            <Label>Department</Label>
            <Input {...register("department")} />
            {errors.department && (
              <p className="text-sm text-red-500">
                {errors.department.message}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="md:col-span-2 flex gap-3">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {isEditMode ? "Update" : "Create"}
            </Button>

            {isEditMode && (
              <Button type="button" variant="outline" onClick={onCancelEdit}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
