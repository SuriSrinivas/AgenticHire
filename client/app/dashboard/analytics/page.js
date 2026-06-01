import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/card";

export default function AnalyticsPage() {
  return (
    <AppShell>
      <h1 className="mb-6 text-3xl font-bold">Analytics</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><strong>Shortlist rate</strong><div className="mt-3 text-3xl font-bold">0%</div></Card>
        <Card><strong>Workflow completion</strong><div className="mt-3 text-3xl font-bold">0%</div></Card>
        <Card><strong>Agent failures</strong><div className="mt-3 text-3xl font-bold">0</div></Card>
      </div>
    </AppShell>
  );
}
