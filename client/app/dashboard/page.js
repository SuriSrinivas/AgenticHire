import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Recruiter dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">Jobs, candidates, approvals, and agent workflow state.</p>
        </div>
        <Button asChild><Link href="/dashboard/jobs/create">Create job</Link></Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {["Active jobs", "Candidates", "Waiting approvals"].map((label) => (
          <Card key={label}>
            <div className="text-sm font-semibold text-slate-600">{label}</div>
            <div className="mt-3 text-3xl font-bold">0</div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
