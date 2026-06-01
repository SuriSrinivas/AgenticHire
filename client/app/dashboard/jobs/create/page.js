"use client";

import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api } from "@/lib/api";

export default function CreateJobPage() {
  const router = useRouter();
  const { register, handleSubmit, formState } = useForm({
    defaultValues: {
      title: "Frontend Developer",
      description: "Build and maintain production web interfaces.",
      required_skills: "React, JavaScript, CSS",
      preferred_skills: "Next.js, Tailwind CSS",
      min_experience: 2,
      workflow_spec_id: "default-hiring-workflow",
      hiring_spec_id: "frontend-developer"
    }
  });

  async function onSubmit(values) {
    await api("/jobs", {
      method: "POST",
      body: JSON.stringify({
        ...values,
        required_skills: values.required_skills.split(",").map((item) => item.trim()).filter(Boolean),
        preferred_skills: values.preferred_skills.split(",").map((item) => item.trim()).filter(Boolean),
        min_experience: Number(values.min_experience)
      })
    });
    router.push("/dashboard/jobs");
  }

  return (
    <AppShell>
      <h1 className="mb-6 text-3xl font-bold">Create job</h1>
      <Card className="max-w-3xl">
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          <label>Title<input {...register("title", { required: true })} /></label>
          <label>Description<textarea rows={5} {...register("description", { required: true })} /></label>
          <label>Required skills<input {...register("required_skills")} /></label>
          <label>Preferred skills<input {...register("preferred_skills")} /></label>
          <label>Minimum experience<input type="number" min="0" {...register("min_experience")} /></label>
          <div className="grid gap-4 md:grid-cols-2">
            <label>Hiring spec<input {...register("hiring_spec_id")} /></label>
            <label>Workflow spec<input {...register("workflow_spec_id")} /></label>
          </div>
          <Button disabled={formState.isSubmitting} className="w-fit"><Save size={18} /> Save job</Button>
        </form>
      </Card>
    </AppShell>
  );
}
