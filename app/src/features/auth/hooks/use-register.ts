import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { register } from "../services/auth.service";
import { useAuth } from "../contexts/auth.context";

export function useRegister() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: register,
    onSuccess: (session) => {
      signIn(session);
      navigate("/");
    },
  });
}
