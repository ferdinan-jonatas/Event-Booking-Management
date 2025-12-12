"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function SessionGuard() {
  const { data: sessionData, isPending } = authClient.useSession();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Public paths that don't require authentication
    const publicPaths = ["/", "/login", "/signup", "/api/auth"];

    if (!pathname) return;

    const isPublic = publicPaths.some((p) => pathname.startsWith(p));

    if (!isPublic && !isPending && !sessionData) {
      // No session, redirect to login
      router.push("/login");
    }
  }, [pathname, sessionData, isPending, router]);

  return null;
}
