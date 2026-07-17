"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";

export function useBookingAuth() {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const requireBookingAuth = useCallback((onAuthenticated?: () => void) => {
    if (!loading && user) {
      onAuthenticated?.();
      return true;
    }

    const currentPath = `${pathname}${window.location.search}${window.location.hash}`;
    router.push(`/login?returnTo=${encodeURIComponent(currentPath)}`);
    return false;
  }, [loading, pathname, router, user]);

  return { user, loading, requireBookingAuth };
}
