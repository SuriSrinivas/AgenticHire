"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api } from "@/lib/api";

export default function PublicJobPage() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    api(`/jobs/${jobId}`).then(setJob).catch(() => setJob(null));
  }, [jobId]);

  return (
    <main className="mx-auto max-w-3xl p-4 py-10">
      <Card>
        <h1 className="text-3xl font-bold">{job?.title || "Job opening"}</h1>
        <p className="mt-4 text-slate-700">{job?.description}</p>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <div><strong>Required</strong><p>{job?.required_skills?.join(", ")}</p></div>
          <div><strong>Preferred</strong><p>{job?.preferred_skills?.join(", ")}</p></div>
        </div>
        <Button asChild className="mt-6"><Link href={`/jobs/${jobId}/apply`}><Send size={18} /> Apply now</Link></Button>
      </Card>
    </main>
  );
}
