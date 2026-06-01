"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function SignupPage() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const { register, handleSubmit, formState } = useForm({ defaultValues: { role: "recruiter" } });

  async function onSubmit(values) {
    const session = await api("/auth/signup", { method: "POST", body: JSON.stringify(values) });
    setSession(session);
    router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center p-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-bold">Create recruiter account</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4">
          <label>Name<input {...register("name", { required: true })} /></label>
          <label>Email<input type="email" {...register("email", { required: true })} /></label>
          <label>Password<input type="password" {...register("password", { required: true, minLength: 8 })} /></label>
          <Button disabled={formState.isSubmitting}><UserPlus size={18} /> Sign up</Button>
        </form>
        <Link href="/login" className="mt-4 block text-sm font-semibold text-primary">Already have an account?</Link>
      </Card>
    </main>
  );
}
