"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const userId = localStorage.getItem("userId");
    const isAuthPage = pathname === "/login" || pathname === "/register";
    if (!userId && !isAuthPage) {
      router.replace("/login");
    }
    // If logged in and on /, redirect to /home
    if (userId && pathname === "/") {
      router.replace("/home");
    }
    // If logged in and on login/register, redirect to /home
    if (userId && isAuthPage) {
      router.replace("/home");
    }
  }, [pathname, router]);

  return <>{children}</>;
}
