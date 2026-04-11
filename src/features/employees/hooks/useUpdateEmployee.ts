import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { employeeApi } from "../services";
import type { UpdateEmployeePayload } from "../types";

type UpdateEmployeeArgs = {
  id: string;
  data: UpdateEmployeePayload;
};

export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateEmployeeArgs) =>
      employeeApi.update(id, data),
    onSuccess: () => {
      toast.success("Cập nhật nhân viên thành công");
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
    onError: () => {
      toast.error("Cập nhật nhân viên thất bại");
    },
  });
};
