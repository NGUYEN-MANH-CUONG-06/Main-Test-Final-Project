export type Employee = {
  id: string;
  name: string;
  age: number;
  position: string;
  department: string;
};

export type CreateEmployeePayload = Omit<Employee, "id">;
export type UpdateEmployeePayload = Omit<Employee, "id">;
