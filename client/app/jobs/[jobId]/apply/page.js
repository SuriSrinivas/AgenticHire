"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api } from "@/lib/api";

export default function ApplyPage() {
  const { jobId } = useParams();
  const { register, handleSubmit, formState } = useForm();
  const [result, setResult] = useState(null);

  async function onSubmit(values) {
    const formData = new FormData();
    formData.append("job_id", jobId);
    formData.append("name", values.name);
    formData.append("email", values.email);
    formData.append("phone", values.phone || "");
    formData.append("resume", values.resume[0]);
    setResult(await api("/candidates/upload", { method: "POST", body: formData }));
  }

  return (
    <main className="mx-auto max-w-2xl p-4 py-10">
      <Card>
        <h1 className="text-3xl font-bold">Apply for this role</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4">
          <label>Name<input {...register("name", { required: true })} /></label>
          <label>Email<input type="email" {...register("email", { required: true })} /></label>
          <label>Phone<input {...register("phone")} /></label>
          <label>Resume PDF<input type="file" accept="application/pdf" {...register("resume", { required: true })} /></label>
          <Button disabled={formState.isSubmitting}><Upload size={18} /> Submit application</Button>
        </form>
        {result && (
          <div className="mt-6 rounded-md border border-border bg-muted p-4">
            <strong>Application submitted.</strong>
            <p className="mt-1 text-sm">Workflow ID: {result.workflow._id}</p>
          </div>
        )}
      </Card>
    </main>
  );
}
