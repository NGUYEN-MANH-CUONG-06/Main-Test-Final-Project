import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { employeeApi } from "../services";
import type { CreateEmployeePayload } from "../types";

export const useCreateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateEmployeePayload) => employeeApi.create(data),
    onSuccess: () => {
      toast.success("Tạo nhân viên thành công");
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
    onError: () => {
      toast.error("Tạo nhân viên thất bại");
    },
  });
};
