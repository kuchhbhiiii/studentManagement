import { useMutation } from "@tanstack/react-query";
import axios from "./axios";

export const useLogin = () => {
  return useMutation(
    (credentials) =>
      axios.post("/users/login", credentials).then((res) => res.data),
    {
      onSuccess: (data) => {
        localStorage.setItem("accessToken", data.accessToken);
      },
    }
  );
};

export const useLogout = () => {
  return useMutation(
    () => axios.post("/users/logout").then((res) => res.data),
    {
      onSuccess: () => {
        localStorage.removeItem("accessToken");
      },
    }
  );
};
