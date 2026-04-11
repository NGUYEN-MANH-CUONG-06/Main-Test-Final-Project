import { useQuery } from "@tanstack/react-query";
import { employeeApi } from "../services";
import type { Employee } from "../types";

export const useEmployees = () => {
  return useQuery<Employee[]>({
    queryKey: ["employees"],
    queryFn: employeeApi.getAll,
  });
};
