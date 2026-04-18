const API_BASE = "/api/auth";

export interface User {
  id: number;
  name: string;
  email: string;
  mobile: string;
  country_code: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || `Request failed (${res.status})`);
  }

  return res.json();
}

export function signup(data: {
  name: string;
  email: string;
  mobile: string;
  country_code: string;
  password: string;
}): Promise<AuthResponse> {
  return request("/signup", { method: "POST", body: JSON.stringify(data) });
}

export function login(data: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return request("/login", { method: "POST", body: JSON.stringify(data) });
}

export function sendOtp(data: {
  mobile: string;
  country_code: string;
}): Promise<{ message: string }> {
  return request("/send-otp", { method: "POST", body: JSON.stringify(data) });
}

export function verifyOtp(data: {
  mobile: string;
  country_code: string;
  otp: string;
}): Promise<AuthResponse> {
  return request("/verify-otp", { method: "POST", body: JSON.stringify(data) });
}

export function getMe(): Promise<User> {
  return request("/me");
}
