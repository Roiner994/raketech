"use client";

import { useEffect, useState } from "react";
import { LoginCard } from "@raketech/ui";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { useRouter } from "next/navigation";
import {
  getClientAllowedAdminEmails,
  isAllowedAdminEmail,
} from "@/lib/adminAuth";
import { auth } from "@/lib/firebase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const allowedAdmins = getClientAllowedAdminEmails();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) return;

      if (isAllowedAdminEmail(user.email, allowedAdmins)) {
        router.replace("/dashboard/physical");
      } else {
        void signOut(auth);
        setError("Esta cuenta no tiene permisos de administración.");
      }
    });

    return unsubscribe;
  }, [router]);

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    setError("");

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      const allowedAdmins = getClientAllowedAdminEmails();
      if (!isAllowedAdminEmail(credential.user.email, allowedAdmins)) {
        await signOut(auth);
        setError("Esta cuenta no tiene permisos de administración.");
        return;
      }

      router.replace("/dashboard/physical");
    } catch (loginError) {
      console.error("Admin login failed:", loginError);
      setError("Credenciales inválidas o usuario sin permisos.");
    } finally {
      setIsLoading(false);
    }
  };

  return <LoginCard onLogin={handleLogin} isLoading={isLoading} error={error} />;
}
