"use client";

import { createContext, useContext, useState, ReactNode } from "react";
export interface User { id: string; email: string; role: "admin" | "user" }

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children, initialUser }: { children: ReactNode; initialUser: User | null }) => {
  const [user, setUser] = useState<User | null>(initialUser);
  const [isAdmin, setIsAdmin] = useState(initialUser?.role === "admin");
  const loading = false;

  const authenticate = async (path: "/api/auth/login" | "/api/auth/signup", email: string, password: string) => {
    try {
      const response = await fetch(path, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) return { error: new Error(result.error || "Authentication failed") };
      if (!result.user) return { error: new Error("Invalid authentication response") };
      setUser(result.user); setIsAdmin(Boolean(result.isAdmin));
      return { error: null };
    } catch {
      return { error: new Error("Unable to connect to the authentication service") };
    }
  };

  const signIn = (email: string, password: string) => authenticate("/api/auth/login", email, password);

  const signUp = (email: string, password: string) => authenticate("/api/auth/signup", email, password);

  const signOut = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    } finally {
      setUser(null); setIsAdmin(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
