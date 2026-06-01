"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ExternalLink, Plus } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api } from "@/lib/api";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api("/jobs").then(setJobs).catch(() => setJobs([]));
  }, []);

  return (
    <AppShell>
      <div className="mb-6 flex items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Jobs</h1>
        <Button asChild><Link href="/dashboard/jobs/create"><Plus size={18} /> Create</Link></Button>
      </div>
      <div className="grid gap-3">
        {jobs.map((job) => (
          <Card key={job._id} className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold">{job.title}</h2>
              <p className="text-sm text-slate-600">{job.required_skills?.join(", ")}</p>
            </div>
            <Button asChild variant="secondary"><Link href={`/jobs/${job._id}/apply`}><ExternalLink size={18} /> Apply page</Link></Button>
          </Card>
        ))}
        {!jobs.length && <Card>No jobs yet.</Card>}
      </div>
    </AppShell>
  );
}
