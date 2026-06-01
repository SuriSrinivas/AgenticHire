"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { api } from "@/lib/api";

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    api("/candidates").then(setCandidates).catch(() => setCandidates([]));
  }, []);

  return (
    <AppShell>
      <h1 className="mb-6 text-3xl font-bold">Candidates</h1>
      <div className="grid gap-3">
        {candidates.map((candidate) => (
          <Card key={candidate._id} className="grid gap-2 md:grid-cols-[1fr_160px_140px]">
            <strong>{candidate.name}</strong>
            <span>{candidate.match_score || 0}% match</span>
            <span className="font-semibold">{candidate.status}</span>
          </Card>
        ))}
        {!candidates.length && <Card>No candidate applications yet.</Card>}
      </div>
    </AppShell>
  );
}
