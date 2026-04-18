import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import * as authApi from "@/api/auth";
import type { User } from "@/api/auth";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithOtp: (mobile: string, countryCode: string, otp: string) => Promise<void>;
  sendOtp: (mobile: string, countryCode: string) => Promise<void>;
  signup: (name: string, email: string, mobile: string, countryCode: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    authApi
      .getMe()
      .then(setUser)
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  const handleAuthResponse = (res: authApi.AuthResponse) => {
    localStorage.setItem("token", res.access_token);
    setUser(res.user);
  };

  const login = useCallback(async (email: string, password: string) => {
    const res = await authApi.login({ email, password });
    handleAuthResponse(res);
  }, []);

  const signup = useCallback(
    async (name: string, email: string, mobile: string, countryCode: string, password: string) => {
      const res = await authApi.signup({ name, email, mobile, country_code: countryCode, password });
      handleAuthResponse(res);
    },
    [],
  );

  const sendOtp = useCallback(async (mobile: string, countryCode: string) => {
    await authApi.sendOtp({ mobile, country_code: countryCode });
  }, []);

  const loginWithOtp = useCallback(async (mobile: string, countryCode: string, otp: string) => {
    const res = await authApi.verifyOtp({ mobile, country_code: countryCode, otp });
    handleAuthResponse(res);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
  }, []);

  const updateUser = useCallback((updatedUser: User) => {
    setUser(updatedUser);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, loginWithOtp, sendOtp, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
