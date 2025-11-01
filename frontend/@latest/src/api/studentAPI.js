import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "./axiox";

export const useStudents = (filters = {}) => {
  return useQuery({
    queryKey: ["students", filters],
    queryFn: async () => {
      const res = await axios.get("/students", { params: filters });
      return res.data;
    },
    keepPreviousData: true,
    staleTime: 1000 * 60,
    retry: 1,
  });
};

export const useAddStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newStudent) => {
      const res = await axios.post("/students", newStudent);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
    onError: (error) => {
      console.error("Error adding student:", error);
    },
  });
};

export const useUpdateStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const res = await axios.put(`/students/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
    onError: (error) => {
      console.error("Error updating student:", error);
    },
  });
};

export const useDeleteStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await axios.delete(`/students/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
    onError: (error) => {
      console.error("Error deleting student:", error);
    },
  });
};
