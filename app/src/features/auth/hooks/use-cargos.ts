import { useQuery } from "@tanstack/react-query";

import { getCargos } from "../services/auth.service";

export function useCargos() {
  return useQuery({
    queryKey: ["cargos"],
    queryFn: getCargos,
  });
}
