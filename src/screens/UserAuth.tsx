"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { safeReturnTo } from "@/lib/auth-redirect";
import { Link } from "@/lib/router-compat";
import logo from "@/assets/logo.png";

const currentReturnTo = () => safeReturnTo(new URLSearchParams(window.location.search).get("returnTo"));

export default function UserAuth({ mode }: { mode: "login" | "signup" }) {
  const { user, loading, signIn, signUp } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setQuery(window.location.search);
    if (!loading && user) router.replace(currentReturnTo());
  }, [loading, router, user]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const result = mode === "signup" ? await signUp(email, password) : await signIn(email, password);
      if (result.error) setError(result.error.message);
      else router.replace(currentReturnTo());
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || user) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;

  const alternateHref = `${mode === "login" ? "/signup" : "/login"}${query}`;

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-sm bg-card rounded-2xl shadow-card border border-border p-8">
        <div className="text-center mb-6">
          <OptimizedImage src={logo} alt="Logo" className="h-12 mx-auto mb-4" />
          <h1 className="text-2xl font-heading font-bold">{mode === "login" ? "Login" : "Sign Up"}</h1>
          <p className="text-muted-foreground text-sm mt-1">{mode === "login" ? "Sign in to book an appointment" : "Create an account to book an appointment"}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} className="pl-10" autoComplete="email" required />
            </div>
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(event) => setPassword(event.target.value)} className="pl-10" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required />
            </div>
          </div>
          {error && <p className="text-destructive text-sm">{error}</p>}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? (mode === "login" ? "Signing in..." : "Creating account...") : (mode === "login" ? "Sign In" : "Sign Up")}
          </Button>
        </form>
        <p className="text-center text-sm text-muted-foreground mt-4">
          {mode === "login" ? "Need an account?" : "Already have an account?"}{" "}
          <Link to={alternateHref} className="text-primary font-semibold">{mode === "login" ? "Sign up" : "Sign in"}</Link>
        </p>
      </div>
    </div>
  );
}
