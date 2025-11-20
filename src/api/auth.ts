import { apiRequest } from "./client";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token?: string;
  user?: { id: string; name?: string; email: string; role?: "ADMIN" | "USER" | string };
}

export async function login(req: LoginRequest): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("auth", "/auth/login", {
    method: "POST",
    body: JSON.stringify(req),
  });
}

export interface RegisterRequest {
  name?: string;
  email: string;
  password: string;
  role?: "ADMIN" | "USER" | string;
}

export async function register(req: RegisterRequest): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("auth", "/auth/register", {
    method: "POST",
    body: JSON.stringify(req),
  });
}