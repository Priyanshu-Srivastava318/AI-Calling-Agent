"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Agent = {
  id: string;
  name: string;
  language: string;
  greeting?: string;
};

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");

  function authHeaders() {
    const token = localStorage.getItem("access_token");
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  }

  async function loadAgents() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/agents`, {
      headers: authHeaders(),
    });
    if (res.ok) setAgents(await res.json());
  }

  useEffect(() => {
    loadAgents();
  }, []);

  async function createAgent(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/agents`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ name, greeting, language: "en" }),
    });
    if (res.ok) {
      setName("");
      setGreeting("");
      loadAgents();
    }
  }

  return (
    <main className="p-8">
      <nav className="mb-8 flex gap-6 text-sm text-neutral-400">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/agents" className="text-neutral-100">Agents</Link>
        <Link href="/dashboard/contacts">Contacts</Link>
      </nav>

      <h1 className="mb-6 text-2xl font-semibold">Agents</h1>

      <form onSubmit={createAgent} className="mb-8 flex max-w-lg gap-2">
        <input
          placeholder="Agent name (e.g. Sarah)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 rounded-md border border-neutral-700 bg-neutral-900 p-2"
          required
        />
        <input
          placeholder="Greeting"
          value={greeting}
          onChange={(e) => setGreeting(e.target.value)}
          className="flex-1 rounded-md border border-neutral-700 bg-neutral-900 p-2"
        />
        <button className="rounded-md bg-emerald-600 px-4 font-medium hover:bg-emerald-500">
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {agents.map((a) => (
          <li key={a.id} className="rounded-md border border-neutral-800 p-3">
            <p className="font-medium">{a.name}</p>
            <p className="text-sm text-neutral-400">{a.greeting || "No greeting set"}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
