import { z } from "zod";

export const employeeSchema = z.object({
  name: z.string().min(1, "Họ tên không được để trống"),
  age: z.coerce
    .number()
    .int("Tuổi phải là số nguyên")
    .positive("Tuổi phải lớn hơn 0"),
  position: z.string().min(1, "Vị trí không được để trống"),
  department: z.string().min(1, "Phòng ban không được để trống"),
});

export type EmployeeFormInput = z.input<typeof employeeSchema>;
export type EmployeeFormValues = z.output<typeof employeeSchema>;
