"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
import { useForm } from "react-hook-form";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const { register, handleSubmit, formState } = useForm();

  async function onSubmit(values) {
    const session = await api("/auth/login", { method: "POST", body: JSON.stringify(values) });
    setSession(session);
    router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center p-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-bold">Recruiter login</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4">
          <label>Email<input type="email" {...register("email", { required: true })} /></label>
          <label>Password<input type="password" {...register("password", { required: true })} /></label>
          <Button disabled={formState.isSubmitting}><LogIn size={18} /> Login</Button>
        </form>
        <Link href="/signup" className="mt-4 block text-sm font-semibold text-primary">Create account</Link>
      </Card>
    </main>
  );
}
