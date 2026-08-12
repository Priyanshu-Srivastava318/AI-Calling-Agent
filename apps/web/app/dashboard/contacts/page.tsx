"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Contact = {
  id: string;
  name: string;
  phone: string;
  status: string;
};

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function authHeaders() {
    const token = localStorage.getItem("access_token");
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  }

  async function loadContacts() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contacts`, {
      headers: authHeaders(),
    });
    if (res.ok) setContacts(await res.json());
  }

  useEffect(() => {
    loadContacts();
  }, []);

  async function createContact(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contacts`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ name, phone, status: "new" }),
    });
    if (res.ok) {
      setName("");
      setPhone("");
      loadContacts();
    }
  }

  return (
    <main className="p-8">
      <nav className="mb-8 flex gap-6 text-sm text-neutral-400">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/agents">Agents</Link>
        <Link href="/dashboard/contacts" className="text-neutral-100">Contacts</Link>
      </nav>

      <h1 className="mb-6 text-2xl font-semibold">Contacts</h1>

      <form onSubmit={createContact} className="mb-8 flex max-w-lg gap-2">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 rounded-md border border-neutral-700 bg-neutral-900 p-2"
          required
        />
        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="flex-1 rounded-md border border-neutral-700 bg-neutral-900 p-2"
          required
        />
        <button className="rounded-md bg-emerald-600 px-4 font-medium hover:bg-emerald-500">
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {contacts.map((c) => (
          <li
            key={c.id}
            className="flex items-center justify-between rounded-md border border-neutral-800 p-3"
          >
            <div>
              <p className="font-medium">{c.name}</p>
              <p className="text-sm text-neutral-400">{c.phone}</p>
            </div>
            <span className="rounded-full bg-neutral-800 px-3 py-1 text-xs">
              {c.status}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
