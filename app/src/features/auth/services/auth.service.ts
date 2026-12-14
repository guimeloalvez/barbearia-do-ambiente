import { api } from "../../../lib/api";
import type {
  Cargo,
  LoginCredentials,
  RegisterData,
  Session,
} from "../types/auth.types";

export async function login(credentials: LoginCredentials): Promise<Session> {
  const response = await api.post<Session>("/auth/login", credentials);

  return response.data;
}

export async function register(data: RegisterData): Promise<Session> {
  const response = await api.post<Session>("/auth/register", data);

  return response.data;
}

export async function getCargos(): Promise<Cargo[]> {
  const response = await api.get<Cargo[]>("/cargo-func");

  return response.data;
}
