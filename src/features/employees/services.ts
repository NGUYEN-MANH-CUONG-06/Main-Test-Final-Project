import { api } from "../../lib/axios";
import type {
  CreateEmployeePayload,
  Employee,
  UpdateEmployeePayload,
} from "./types";

export const employeeApi = {
  getAll: async (): Promise<Employee[]> => {
    const { data } = await api.get<Employee[]>("/employees");
    return data;
  },

  create: async (payload: CreateEmployeePayload): Promise<Employee> => {
    const { data } = await api.post<Employee>("/employees", payload);
    return data;
  },

  update: async (
    id: string,
    payload: UpdateEmployeePayload,
  ): Promise<Employee> => {
    const { data } = await api.put<Employee>(`/employees/${id}`, payload);
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/employees/${id}`);
  },
};
