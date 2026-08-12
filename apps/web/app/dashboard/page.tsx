"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Summary = {
  agents: number;
  contacts: number;
  calls: number;
  appointmentsBooked: number;
};

export default function DashboardPage() {
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setSummary)
      .catch(() => setSummary(null));
  }, []);

  const cards = [
    { label: "Agents", value: summary?.agents ?? "—" },
    { label: "Contacts", value: summary?.contacts ?? "—" },
    { label: "Calls", value: summary?.calls ?? "—" },
    { label: "Appointments Booked", value: summary?.appointmentsBooked ?? "—" },
  ];

  return (
    <main className="p-8">
      <nav className="mb-8 flex gap-6 text-sm text-neutral-400">
        <Link href="/dashboard" className="text-neutral-100">Dashboard</Link>
        <Link href="/dashboard/agents">Agents</Link>
        <Link href="/dashboard/contacts">Contacts</Link>
      </nav>

      <h1 className="mb-6 text-2xl font-semibold">Overview</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-lg border border-neutral-800 p-4">
            <p className="text-sm text-neutral-400">{c.label}</p>
            <p className="text-2xl font-semibold">{c.value}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
